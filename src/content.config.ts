import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Content lives in Git and is edited through the admin panel (/admin, Sveltia CMS).
 * Keep these schemas in sync with public/admin/config.yml.
 *
 * Bilingual content uses one file per language, e.g.
 *   src/content/news/<slug>/index.pl.md   (Polish – always written first)
 *   src/content/news/<slug>/index.en.md   (English – optional, often machine-translated)
 * Photos sit next to the post in the same folder.
 */

const LANG_FILE = /^(.*?)(?:\/index)?\.(pl|en)\.md$/;

/** "2026-10-start-sezonu/index.pl.md" -> "2026-10-start-sezonu/pl" */
function langId({ entry }: { entry: string }) {
  const m = entry.replace(/\\/g, '/').match(LANG_FILE);
  if (!m) throw new Error(`Unexpected content file name: ${entry} (expected *.pl.md or *.en.md)`);
  return `${m[1]}/${m[2]}`;
}

const youtubeUrl = z
  .string()
  .regex(/(youtube\.com|youtu\.be)\//, 'Only YouTube links are supported for videos');

const news = defineCollection({
  loader: glob({ pattern: '**/index.{pl,en}.md', base: './src/content/news', generateId: langId }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string().optional(),
      // Fields below are taken from the Polish file; in English files they may be missing.
      date: z.coerce.date().optional(),
      category: z.enum(['news', 'competition', 'results']).default('news'),
      cover: image().optional(),
      images: z.array(image()).default([]),
      videos: z.array(youtubeUrl).default([]),
      eventDate: z.coerce.date().optional(),
      eventEndDate: z.coerce.date().optional(),
      eventLocation: z.string().optional(),
      draft: z.boolean().default(false),
      // Set by scripts/translate.mjs for automatic translations.
      machineTranslated: z.boolean().default(false),
      sourceHash: z.string().optional(),
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: '*.{pl,en}.md', base: './src/content/pages', generateId: langId }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    machineTranslated: z.boolean().default(false),
    sourceHash: z.string().optional(),
  }),
});

const gallery = defineCollection({
  loader: glob({
    pattern: '*/index.md',
    base: './src/content/gallery',
    generateId: ({ entry }) => entry.replace(/\\/g, '/').split('/')[0],
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      title_en: z.string().optional(),
      date: z.coerce.date(),
      photos: z.array(
        z.object({
          image: image(),
          caption: z.string().optional(),
        }),
      ),
      videos: z.array(youtubeUrl).default([]),
    }),
});

export const collections = { news, pages, gallery };
