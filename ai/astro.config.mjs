// Viktorious AI: the second site in this repo. It has its own pages and texts
// and shares components, styles, demos and company details with ../src.
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { rehypePlaceholders } from '../src/lib/rehype-placeholders.mjs';

process.env.PUBLIC_SITE = 'ai';

export default defineConfig({
  site: 'https://ai.viktoriousglobal.com',
  publicDir: '../public',
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: { rehypePlugins: [rehypePlaceholders] },
  vite: { plugins: [tailwindcss()] },
});
