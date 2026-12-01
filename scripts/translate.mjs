#!/usr/bin/env node
/**
 * Creates or refreshes English versions of Polish content using DeepL.
 *
 *   src/content/news/<slug>/index.pl.md  ->  index.en.md
 *   src/content/pages/<name>.pl.md       ->  <name>.en.md
 *
 * Rules:
 *  - missing English file                         -> translate
 *  - English file with machineTranslated: true
 *    and the Polish file changed since then        -> translate again
 *  - English file edited by a person
 *    (machineTranslated: false)                   -> never touched
 *
 * Usage: DEEPL_API_KEY=xxx node scripts/translate.mjs [--dry-run]
 * Runs automatically in GitHub Actions (.github/workflows/translate.yml).
 * The DeepL API Free plan (500,000 characters/month) is far more than a club needs.
 */
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DRY_RUN = process.argv.includes('--dry-run');
const KEY = process.env.DEEPL_API_KEY;
const TEXT_FIELDS = ['title', 'summary', 'description', 'eventLocation'];

function findSources() {
  const files = [];
  const newsDir = join(ROOT, 'src/content/news');
  if (existsSync(newsDir)) {
    for (const d of readdirSync(newsDir, { withFileTypes: true })) {
      const f = join(newsDir, d.name, 'index.pl.md');
      if (d.isDirectory() && existsSync(f)) files.push(f);
    }
  }
  const pagesDir = join(ROOT, 'src/content/pages');
  if (existsSync(pagesDir)) {
    for (const name of readdirSync(pagesDir)) if (name.endsWith('.pl.md')) files.push(join(pagesDir, name));
  }
  return files;
}

// CORE_SCHEMA keeps dates like 2026-10-05 as plain strings, so they are written back unchanged.
function parse(source) {
  const m = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return { data: {}, body: source };
  return { data: yaml.load(m[1], { schema: yaml.CORE_SCHEMA }) ?? {}, body: m[2].trim() };
}

function stringify(data, body) {
  const front = yaml.dump(data, { schema: yaml.CORE_SCHEMA, lineWidth: -1, quotingType: "'" });
  return `---\n${front}---\n\n${body.trim()}\n`;
}

async function deepl(texts) {
  const endpoint = KEY.endsWith(':fx') ? 'https://api-free.deepl.com' : 'https://api.deepl.com';
  const res = await fetch(`${endpoint}/v2/translate`, {
    method: 'POST',
    headers: { Authorization: `DeepL-Auth-Key ${KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text: texts,
      source_lang: 'PL',
      target_lang: 'EN-GB',
      preserve_formatting: true,
      context: 'Website of an amateur curling club in Gdańsk, Poland.',
    }),
  });
  if (!res.ok) throw new Error(`DeepL error ${res.status}: ${await res.text()}`);
  const json = await res.json();
  return json.translations.map((t) => t.text);
}

async function main() {
  const todo = [];
  for (const plFile of findSources()) {
    const enFile = plFile.replace(/\.pl\.md$/, '.en.md');
    const plSource = readFileSync(plFile, 'utf8');
    const hash = createHash('sha256').update(plSource).digest('hex').slice(0, 12);
    if (existsSync(enFile)) {
      const en = parse(readFileSync(enFile, 'utf8')).data;
      if (en.machineTranslated !== true || en.sourceHash === hash) continue;
    }
    todo.push({ plFile, enFile, plSource, hash });
  }

  if (todo.length === 0) {
    console.log('Nothing to translate.');
    return;
  }
  console.log(`To translate (${todo.length}):\n${todo.map((t) => '  ' + t.enFile.slice(ROOT.length)).join('\n')}`);
  if (DRY_RUN) return;
  if (!KEY) {
    console.log('DEEPL_API_KEY is not set – skipping. English pages will show the Polish text with a notice.');
    return;
  }

  for (const { plFile, enFile, plSource, hash } of todo) {
    const { data, body } = parse(plSource);
    const fields = TEXT_FIELDS.filter((f) => typeof data[f] === 'string' && data[f].trim());
    const translated = await deepl([...fields.map((f) => data[f]), body]);
    const enData = { ...data };
    fields.forEach((f, i) => (enData[f] = translated[i]));
    enData.machineTranslated = true;
    enData.sourceHash = hash;
    writeFileSync(enFile, stringify(enData, translated.at(-1)));
    console.log(`✓ ${enFile.slice(ROOT.length)}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
