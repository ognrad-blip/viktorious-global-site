import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { legalFrom, pageSchema, studioSchema } from '../../src/content.config';

// Paths are relative to the studio/ folder. The demo files are in ../src/content/studio.
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: pageSchema,
});
const studio = defineCollection({
  loader: glob({ pattern: ['**/*.md', '!README.md'], base: '../src/content/studio' }),
  schema: studioSchema,
});

const legal = legalFrom('../src/content/legal');
export const collections = { pages, studio, legal };
