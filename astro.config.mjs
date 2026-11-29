import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { rehypePlaceholders } from './src/lib/rehype-placeholders.mjs';

export default defineConfig({
  site: 'https://viktoriousglobal.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: { rehypePlugins: [rehypePlaceholders] },
  vite: { plugins: [tailwindcss()] },
});
