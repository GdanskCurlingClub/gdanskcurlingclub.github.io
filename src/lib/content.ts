import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n';

type NewsEntry = CollectionEntry<'news'>;
type NewsData = NewsEntry['data'];

export type TranslationStatus = 'original' | 'machine' | 'missing';

export interface LocalizedPost {
  slug: string;
  lang: Lang;
  /** Text fields come from the requested language, everything else (date, photos, videos…) from Polish. */
  data: NewsData & { date: Date };
  /** The entry whose body should be rendered. */
  entry: NewsEntry;
  status: TranslationStatus;
}

const TEXT_FIELDS = ['title', 'summary', 'eventLocation'] as const;

function splitId(id: string) {
  const i = id.lastIndexOf('/');
  return { slug: id.slice(0, i), lang: id.slice(i + 1) as Lang };
}

/** All published posts for a language, newest first. English falls back to Polish when not translated. */
export async function getPosts(lang: Lang): Promise<LocalizedPost[]> {
  const all = await getCollection('news');
  const bySlug = new Map<string, Partial<Record<Lang, NewsEntry>>>();
  for (const entry of all) {
    const { slug, lang: l } = splitId(entry.id);
    bySlug.set(slug, { ...bySlug.get(slug), [l]: entry });
  }

  const posts: LocalizedPost[] = [];
  for (const [slug, versions] of bySlug) {
    const source = versions.pl;
    if (!source || source.data.draft) continue;
    if (!source.data.date) throw new Error(`Post "${slug}" is missing a date in index.pl.md`);

    const translated = lang === 'pl' ? source : versions[lang];
    const data = { ...source.data, date: source.data.date } as LocalizedPost['data'];
    if (translated && translated !== source) {
      for (const field of TEXT_FIELDS) {
        if (translated.data[field]) (data as Record<string, unknown>)[field] = translated.data[field];
      }
    }
    posts.push({
      slug,
      lang,
      data,
      entry: translated ?? source,
      status: !translated ? 'missing' : translated.data.machineTranslated ? 'machine' : 'original',
    });
  }
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Competitions with an event date, soonest first. Past ones are hidden in the browser (see UpcomingEvents). */
export async function getEvents(lang: Lang) {
  const posts = await getPosts(lang);
  return posts
    .filter((p) => p.data.category === 'competition' && p.data.eventDate)
    .sort((a, b) => a.data.eventDate!.getTime() - b.data.eventDate!.getTime());
}

/** A static page text (about, membership, schedule…) with Polish fallback. */
export async function getPage(name: string, lang: Lang) {
  const entry = (await getEntry('pages', `${name}/${lang}`)) ?? (await getEntry('pages', `${name}/pl`));
  if (!entry) throw new Error(`Missing page content: src/content/pages/${name}.pl.md`);
  const status: TranslationStatus = entry.id.endsWith(`/${lang}`)
    ? entry.data.machineTranslated
      ? 'machine'
      : 'original'
    : 'missing';
  return { entry, status };
}

export async function getAlbums() {
  const albums = await getCollection('gallery');
  return albums.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Extracts the video id from any common YouTube link format. */
export function youtubeId(url: string): string | undefined {
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/);
  return m?.[1];
}
