import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { pageSchema } from '../../src/content.config';

// Paths are relative to the ai/ folder.
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: pageSchema,
});
export const collections = { pages };
