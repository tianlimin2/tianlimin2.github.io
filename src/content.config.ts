/**
 * Content schemas.
 *
 * Every content file is validated here at build time. If something is wrong
 * (missing field, wrong type, malformed YAML), the build fails with a clear
 * message and the live site is NOT updated — it keeps the last good version.
 */
import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { parse } from 'yaml';

/* ---------- reusable field types ---------- */

const text = z.string().trim().min(1);

/** Optional text: empty strings and null (e.g. cleared CMS fields) become undefined. */
const optText = z
  .string()
  .nullish()
  .transform((v) => (v && v.trim() ? v.trim() : undefined));

/** Year-like values such as 2024, "2024", "Sep 2024", "2024–2025". */
const yearish = z.union([z.string(), z.number()]).transform((v) => String(v).trim());
const optYearish = z
  .union([z.string(), z.number()])
  .nullish()
  .transform((v) => (v === null || v === undefined || String(v).trim() === '' ? undefined : String(v).trim()));

const stringList = z
  .array(z.string().nullish())
  .nullish()
  .transform((v) => (v ?? []).filter((s): s is string => Boolean(s && s.trim())));

const link = z.object({ label: text, url: text });
const linkList = z
  .array(link)
  .nullish()
  .transform((v) => v ?? []);

const optDate = z.preprocess((v) => (v === '' || v === null ? undefined : v), z.coerce.date().optional());

function listOf<T extends z.ZodTypeAny>(schema: T) {
  return z
    .array(schema)
    .nullish()
    .transform((v) => v ?? []);
}

/* ---------- YAML parsers for the file loader ---------- */

/** A YAML file with `key: value` fields becomes one entry with the given id. */
const singleton = (id: string) => (raw: string) => {
  const data = parse(raw);
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new Error(`src/content/${id}.yaml must contain "key: value" fields.`);
  }
  return [{ ...data, id }];
};

/** A YAML file that is a top-level list becomes one entry per item (order kept). */
const listFile = (name: string) => (raw: string) => {
  const data = parse(raw) ?? [];
  if (!Array.isArray(data)) {
    throw new Error(`src/content/${name}.yaml must be a list (each item starts with "- ").`);
  }
  return data.map((item: Record<string, unknown>, i: number) => ({
    ...item,
    id: String(i + 1).padStart(3, '0'),
    order: i,
  }));
};

/* ---------- collections ---------- */

const profile = defineCollection({
  loader: file('src/content/profile.yaml', { parser: singleton('profile') }),
  schema: z.object({
    name: text,
    shortName: optText,
    position: text,
    affiliation: text,
    affiliationUrl: optText,
    location: optText,
    email: text,
    photo: optText,
    tagline: text,
    bio: text,
    status: z
      .object({
        show: z.boolean().default(true),
        text: optText,
      })
      .nullish(),
    interests: stringList,
    authorNames: stringList,
    links: linkList,
  }),
});

const cv = defineCollection({
  loader: file('src/content/cv.yaml', { parser: singleton('cv') }),
  schema: z.object({
    updated: optDate,
    education: listOf(
      z.object({
        degree: text,
        institution: text,
        location: optText,
        start: yearish,
        end: optYearish,
        thesis: optText,
        advisor: optText,
        details: stringList,
      }),
    ),
    positions: listOf(
      z.object({
        title: text,
        org: text,
        location: optText,
        start: yearish,
        end: optYearish,
        details: stringList,
      }),
    ),
    awards: listOf(
      z.object({
        title: text,
        org: optText,
        year: yearish,
        note: optText,
      }),
    ),
    talks: listOf(
      z.object({
        title: text,
        event: text,
        location: optText,
        date: yearish,
        kind: optText,
        url: optText,
      }),
    ),
    teaching: listOf(
      z.object({
        role: text,
        course: text,
        institution: optText,
        term: yearish,
      }),
    ),
    service: listOf(
      z.object({
        role: text,
        detail: optText,
        year: optYearish,
      }),
    ),
    skills: listOf(
      z.object({
        group: text,
        items: stringList,
      }),
    ),
    languages: listOf(
      z.object({
        name: text,
        level: text,
      }),
    ),
  }),
});

export const PUBLICATION_TYPES = ['journal', 'conference', 'workshop', 'chapter', 'preprint', 'thesis', 'other'] as const;

const publications = defineCollection({
  loader: file('src/content/publications.yaml', { parser: listFile('publications') }),
  schema: z.object({
    title: text,
    authors: z.array(text).min(1, { error: 'authors needs at least one name' }),
    venue: text,
    year: z.coerce
      .number({ error: 'year must be a number, e.g. 2026' })
      .int()
      .min(1900, { error: 'year must be a number, e.g. 2026' })
      .max(2100),
    type: z.enum(PUBLICATION_TYPES, {
      error: `type must be one of: ${PUBLICATION_TYPES.join(', ')}`,
    }),
    volume: optYearish,
    issue: optYearish,
    pages: optText,
    month: optText,
    note: optText,
    status: optText,
    doi: optText,
    url: optText,
    pdf: optText,
    code: optText,
    data: optText,
    slides: optText,
    abstract: optText,
    award: optText,
    featured: z.boolean().nullish().transform((v) => v ?? false),
    order: z.number().default(0),
  }),
});

const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: z.object({
    title: text,
    summary: text,
    start: yearish,
    end: optYearish,
    status: z.enum(['ongoing', 'completed']).default('ongoing'),
    role: optText,
    collaborators: stringList,
    tags: stringList,
    cover: optText,
    coverAlt: optText,
    links: linkList,
    featured: z.boolean().nullish().transform((v) => v ?? false),
    order: z.coerce.number().default(100),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: text,
    description: text,
    date: z.coerce.date(),
    updated: optDate,
    tags: stringList,
    draft: z.boolean().nullish().transform((v) => v ?? false),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.object({
    title: text,
    description: optText,
    updated: optDate,
  }),
});

export const collections = { profile, cv, publications, research, blog, pages };
