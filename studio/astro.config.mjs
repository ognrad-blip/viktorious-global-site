// Viktorious Studio: the demos site. It has its own pages and texts and shares
// components, styles, demo files and company details with ../src.
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { rehypePlaceholders } from '../src/lib/rehype-placeholders.mjs';

process.env.PUBLIC_SITE = 'studio';

export default defineConfig({
  site: 'https://studio.viktoriousgroup.com',
  publicDir: '../public',
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: { rehypePlugins: [rehypePlaceholders] },
  vite: { plugins: [tailwindcss()] },
});
