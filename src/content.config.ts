import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** A case study. Body is MDX so figures can sit between paragraphs. */
const work = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    /** One-line summary used in lists and meta description. */
    summary: z.string(),
    role: z.string(),
    timeline: z.string(),
    /** Short year or range for the index, e.g. "2025". */
    year: z.string(),
    team: z.string().optional(),
    tools: z.array(z.string()).default([]),
    order: z.number(),
    featured: z.boolean().default(false),
    /** Path relative to src/assets. Falls back to a placeholder if the file is missing. */
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    links: z.array(z.object({ label: z.string(), href: z.url() })).default([]),
    /** True for entries that are intentionally brief (no full write-up yet). */
    stub: z.boolean().default(false),
  }),
});

/**
 * A set of photographs. Used by both the Photography and Fashion sections.
 *
 * Real images: drop files into src/assets/<collection>/<id>/ (e.g. 01-kyoto.jpg).
 * Until then, `plates` describes the placeholders to draw.
 */
const galleryShape = {
  title: z.string(),
  order: z.number(),
  description: z.string().optional(),
  location: z.string().optional(),
  date: z.string().optional(),
  camera: z.string().optional(),
  lens: z.string().optional(),
  software: z.string().optional(),
  /** Series grouping on the index page. */
  group: z.string().optional(),
  /** Alt text for the cover/plates when real images are added. */
  alt: z.string().optional(),
  plates: z
    .array(
      z.object({
        ratio: z.string().default('4 / 5'),
        caption: z.string().optional(),
      }),
    )
    .default([]),
  /** Notes to self about content that still needs checking. Never rendered. */
  todo: z.string().optional(),
};

const photography = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/photography' }),
  schema: z.object(galleryShape),
});

const fashion = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/fashion' }),
  schema: z.object(galleryShape),
});

export const collections = { work, photography, fashion };
