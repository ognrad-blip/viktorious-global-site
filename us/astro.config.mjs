// Viktorious Sales: the third site in this repo, sales outsourcing for the US
// market, in American English only. It has its own pages, texts and layout and
// shares the design tokens, small components and company details with ../src.
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { rehypePlaceholders } from '../src/lib/rehype-placeholders.mjs';

process.env.PUBLIC_SITE = 'us';

export default defineConfig({
  // Replace when the domain is chosen, together with siteUrls.us in src/data/site.ts.
  site: 'https://viktorious-sales.vercel.app',
  publicDir: '../public',
  trailingSlash: 'always',
  build: { format: 'directory' },
  prefetch: { prefetchAll: true },
  markdown: { rehypePlugins: [rehypePlaceholders] },
  vite: { plugins: [tailwindcss()] },
});
