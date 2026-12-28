// Online brending: what people see when they look up a business. It has its own pages, look and texts and shares
// the logo, base styles and company details with ../src.
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { rehypePlaceholders } from '../src/lib/rehype-placeholders.mjs';

process.env.PUBLIC_SITE = 'brend';

export default defineConfig({
  site: 'https://brend.viktoriousgroup.com',
  publicDir: '../public',
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: { rehypePlugins: [rehypePlaceholders] },
  vite: { plugins: [tailwindcss()] },
});
