import type { CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';
import { folderImages } from './images';

export type GalleryKind = 'photography' | 'fashion';
export type GalleryEntry = CollectionEntry<'photography'> | CollectionEntry<'fashion'>;

export interface Plate {
  /** 1-based plate number, shown in the caption. */
  n: number;
  image?: ImageMetadata;
  /** Only used for placeholders. */
  ratio: string;
  alt: string;
  caption?: string;
  label: string;
  /** Own row, so the following plates can sit beside each other. */
  wide?: boolean;
}

/**
 * Real photos if any exist in src/assets/<kind>/<id>/, otherwise the
 * placeholders described in the content file.
 */
export async function getPlates(kind: GalleryKind, entry: GalleryEntry): Promise<Plate[]> {
  const { title, alt, plates } = entry.data;
  const real = await folderImages(`${kind}/${entry.id}`);
  if (real.length) {
    return real.map(({ image }, i) => ({
      n: i + 1,
      image,
      ratio: `${image.width} / ${image.height}`,
      alt: alt ?? `${title}, plate ${i + 1}`,
      label: title,
      wide: plates[i]?.wide,
    }));
  }
  return plates.map((plate, i) => ({
    n: i + 1,
    ratio: plate.ratio,
    caption: plate.caption,
    wide: plate.wide,
    alt: alt ?? `${title}, plate ${i + 1}`,
    label: `${title}, plate ${i + 1}`,
  }));
}

export async function getCover(kind: GalleryKind, entry: GalleryEntry) {
  const real = await folderImages(`${kind}/${entry.id}`);
  const index = (entry.data.cover ?? 1) - 1;
  return real[index]?.image ?? real[0]?.image;
}

export function metaLine(entry: GalleryEntry) {
  const { location, date } = entry.data;
  return [location, date].filter(Boolean).join(' \u00b7 ');
}

/** Lookbook series open as a page-turn book. Modeling stays a contact sheet. */
const bookGroups = new Set(['editorials', 'styled-japan', 'styled-brands', 'cosplay']);

export function usesBook(entry: GalleryEntry) {
  return !!entry.data.group && bookGroups.has(entry.data.group);
}

export const fashionGroups: { id: string; title: string; intro?: string }[] = [
  { id: 'modeling', title: 'Modeling', intro: 'Commercial work and digitals.' },
  { id: 'editorials', title: 'Editorials', intro: 'Travel and milestone stories, shot and edited by me.' },
  {
    id: 'styled-japan',
    title: 'StylEd: Japan',
    intro: 'An editorial-style series exploring colour restraint and repetition through everyday fashion in Japan.',
  },
  {
    id: 'styled-brands',
    title: 'StylEd: Brands',
    intro: 'Highlighting and commemorating small businesses and online brands.',
  },
  { id: 'cosplay', title: 'Cosplay', intro: 'Character looks, from costume to the props that finish them.' },
];
