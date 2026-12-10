import type { ImageMetadata } from 'astro';

/**
 * Every image under src/assets is discoverable by its path relative to that
 * folder, e.g. "work/yelp-cover.png". This is what makes placeholders
 * self-healing: drop a real file at the expected path and it replaces the
 * placeholder on the next build, with no code changes.
 */
const modules = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
);

const PREFIX = '/src/assets/';

export async function resolveImage(src?: string): Promise<ImageMetadata | undefined> {
  if (!src) return undefined;
  const loader = modules[PREFIX + src];
  return loader ? (await loader()).default : undefined;
}

export interface FolderImage {
  src: string;
  image: ImageMetadata;
}

/**
 * Real images that live in src/assets/<folder>/, sorted by filename.
 * Name files 01-..., 02-... to control order.
 */
export async function folderImages(folder: string): Promise<FolderImage[]> {
  const prefix = `${PREFIX}${folder.replace(/\/$/, '')}/`;
  const keys = Object.keys(modules)
    .filter((key) => key.startsWith(prefix))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  return Promise.all(
    keys.map(async (key) => ({
      src: key.slice(PREFIX.length),
      image: (await modules[key]()).default,
    })),
  );
}
