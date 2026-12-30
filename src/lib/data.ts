import { getCollection, getEntry } from 'astro:content';

/* ---------- loaders ---------- */

export async function getProfile() {
  const entry = await getEntry('profile', 'profile');
  if (!entry) throw new Error('Missing src/content/profile.yaml');
  return entry.data;
}

export async function getCv() {
  const entry = await getEntry('cv', 'cv');
  if (!entry) throw new Error('Missing src/content/cv.yaml');
  return entry.data;
}

export async function getPublications() {
  const items = await getCollection('publications');
  return items.map((e) => e.data).sort((a, b) => b.year - a.year || a.order - b.order);
}

export async function getResearch() {
  const items = await getCollection('research');
  return items.sort((a, b) => a.data.order - b.data.order || b.data.start.localeCompare(a.data.start));
}

export async function getPosts() {
  const items = await getCollection('blog', ({ data }) => !data.draft);
  return items.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getPage(id: string) {
  const entry = await getEntry('pages', id);
  if (!entry) throw new Error(`Missing src/content/pages/${id}.md`);
  return entry;
}

export type Profile = Awaited<ReturnType<typeof getProfile>>;
export type Publication = Awaited<ReturnType<typeof getPublications>>[number];

/* ---------- formatting helpers ---------- */

export const ACCENTS = ['yellow', 'sky', 'pink', 'mint', 'lilac'] as const;
export const accentAt = (i: number) => ACCENTS[i % ACCENTS.length];

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

export const period = (start: string, end?: string) => `${start} – ${end ?? 'present'}`;

/** Split "I study *something* here" into plain and highlighted parts. */
export function highlight(text: string) {
  return text
    .split('*')
    .map((t, i) => ({ text: t, mark: i % 2 === 1 }))
    .filter((p) => p.text.length > 0);
}

export const plain = (text: string) => text.replaceAll('*', '');

export const initials = (profile: Profile) =>
  profile.shortName ||
  profile.name
    .split(/\s+/)
    .map((w) => w[0] ?? '')
    .join('')
    .slice(0, 2)
    .toUpperCase();

const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}]/gu, '');

export const myNames = (profile: Profile) =>
  [profile.name, ...profile.authorNames].map(norm).filter(Boolean);

export const isMe = (author: string, names: string[]) => names.includes(norm(author));

export const doiUrl = (doi: string) => (doi.startsWith('http') ? doi : `https://doi.org/${doi}`);

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');

export const PUB_TYPE_LABELS: Record<Publication['type'], string> = {
  journal: 'Journal',
  conference: 'Conference',
  workshop: 'Workshop',
  chapter: 'Book chapter',
  preprint: 'Preprint',
  thesis: 'Thesis',
  other: 'Other',
};

export const PUB_TYPE_PLURAL: Record<Publication['type'], string> = {
  journal: 'Journal articles',
  conference: 'Conference papers',
  workshop: 'Workshop papers',
  chapter: 'Book chapters',
  preprint: 'Preprints',
  thesis: 'Theses',
  other: 'Other',
};

/** Build a BibTeX entry from the publication fields. */
export function toBibtex(p: Publication) {
  const bibType = {
    journal: 'article',
    conference: 'inproceedings',
    workshop: 'inproceedings',
    chapter: 'incollection',
    preprint: 'misc',
    thesis: 'phdthesis',
    other: 'misc',
  }[p.type];
  const venueField = {
    article: 'journal',
    inproceedings: 'booktitle',
    incollection: 'booktitle',
    misc: 'howpublished',
    phdthesis: 'school',
  }[bibType];
  const last = (p.authors[0] ?? 'anon').trim().split(/\s+/).pop() ?? 'anon';
  const word = p.title.split(/\s+/).find((w) => w.replace(/[^A-Za-z]/g, '').length > 3) ?? 'paper';
  const key = `${last}${p.year}${word}`.replace(/[^A-Za-z0-9]/g, '').toLowerCase();
  const fields: [string, string | number | undefined][] = [
    ['title', `{${p.title}}`],
    ['author', p.authors.join(' and ')],
    [venueField, p.venue],
    ['year', p.year],
    ['doi', p.doi],
    ['url', p.url],
  ];
  const body = fields
    .filter(([, v]) => v !== undefined && v !== '')
    .map(([k, v]) => `  ${k} = {${v}}`)
    .join(',\n');
  return `@${bibType}{${key},\n${body}\n}`;
}
