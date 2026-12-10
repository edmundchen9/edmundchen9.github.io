import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Old Framer URLs -> new URLs. Astro emits a small redirect page for each,
// which is the only option on GitHub Pages (no server-side redirects).
const redirects = {
  '/casestudies': '/work/',
  '/casestudies/ati': '/work/ati/',
  '/casestudies/courselect': '/work/courselect/',
  '/casestudies/partsasist': '/work/partsasist/',
  '/casestudies/tacogram': '/work/tacograms/',
  '/casestudies/yelp': '/work/yelp/',
  '/resumeandskills': '/resume/',
  '/contactme': '/contact/',
  '/hobbycorner': '/hobby-corner/',
};

export default defineConfig({
  site: 'https://edmundchen.xyz',
  trailingSlash: 'always',
  redirects,
  integrations: [mdx(), sitemap()],
});
