import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { legalFrom, pageSchema } from '../../src/content.config';

// Paths are relative to the ai/ folder.
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: pageSchema,
});
const legal = legalFrom('../src/content/legal');
export const collections = { pages, legal };
