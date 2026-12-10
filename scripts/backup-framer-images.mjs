// One-off helper: downloads every image referenced by the three Framer sites
// into ./originals-backup/<site>/ so nothing is lost when the subscription ends.
// Usage: node scripts/backup-framer-images.mjs
import { mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const sites = {
  main: {
    base: 'https://www.edmundchen.xyz',
    routes: ['/', '/about', '/casestudies', '/casestudies/ati', '/casestudies/courselect', '/casestudies/partsasist', '/casestudies/tacogram', '/casestudies/yelp', '/resumeandskills', '/hobbycorner', '/contactme'],
  },
  fashion: {
    base: 'https://edmundchenfashion.framer.website',
    routes: ['/', '/about', '/works', '/gallery', '/digitals', '/contact',
      '/styled/chicago', '/styled/kamakura', '/styled/kobe', '/styled/kyoto-kiyomizudera', '/styled/kyoto-philosophers-path', '/styled/nara', '/styled/shibuya',
      '/travel/graduation/graduation', '/travel/japan/lost-in-japan', '/travel/seattle-theemeraldcity'],
  },
  photo: {
    base: 'https://edmundchenphoto.framer.website',
    routes: ['/', '/about', '/contact', '/Project/my-favorite-person', '/Project/on-the-move', '/Project/serenity-in-niseko', '/Project/slice-of-life', '/Project/university-of-virginia'],
  },
};

const IMG_RE = /https:\/\/framerusercontent\.com\/(?:images|assets)\/[A-Za-z0-9_-]+\.(?:png|jpe?g|webp|avif|gif|svg)/g;

for (const [name, { base, routes }] of Object.entries(sites)) {
  const dir = path.join('originals-backup', name);
  await mkdir(dir, { recursive: true });
  const urls = new Set();
  for (const route of routes) {
    try {
      const res = await fetch(base + route);
      if (!res.ok) { console.warn(`  ! ${base + route} -> ${res.status}`); continue; }
      const html = await res.text();
      for (const m of html.matchAll(IMG_RE)) urls.add(m[0]);
    } catch (err) {
      console.warn(`  ! ${base + route}: ${err.message}`);
    }
  }
  console.log(`${name}: ${urls.size} images`);
  for (const url of urls) {
    const file = path.join(dir, path.basename(url));
    if (existsSync(file)) continue;
    try {
      const res = await fetch(url);
      if (!res.ok) { console.warn(`  ! ${url} -> ${res.status}`); continue; }
      await writeFile(file, Buffer.from(await res.arrayBuffer()));
    } catch (err) {
      console.warn(`  ! ${url}: ${err.message}`);
    }
  }
}
console.log('Done. Review originals-backup/ and swap in your full-res originals where you have them.');
