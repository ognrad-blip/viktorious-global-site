import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Each page's text lives in src/content/pages/<lang>/<page>.md.
// Frontmatter holds short structured text (headlines, tiles, steps);
// the Markdown body holds the longer prose.
const item = z.object({ title: z.string(), text: z.string(), href: z.string().optional() });

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    heading: z.string(),
    lead: z.string().optional(),
    whatHeading: z.string().optional(),
    startHeading: z.string().optional(),
    items: z.array(item).optional(),
    proofs: z.array(item.extend({ sources: z.array(z.object({ label: z.string(), href: z.string() })).optional() })).optional(),
    categories: z.array(item).optional(),
    also: z.array(item).optional(),
    options: z.array(item.extend({ tag: z.string() })).optional(),
    members: z.array(z.object({ name: z.string(), role: z.string(), text: z.string(), initials: z.string(), photo: z.string().optional(), links: z.array(z.object({ label: z.string(), href: z.string() })).optional() })).optional(),
    steps: z.array(item).optional(),
    cta: z.object({ label: z.string(), href: z.string(), note: z.string().optional() }).optional(),
    status: z.string().optional(),
    cadence: z.string().optional(),
    guarantee: z.string().optional(),
    confidential: z.string().optional(),
    services: z
      .array(
        z.object({
          id: z.string(),
          tag: z.string(),
          title: z.string(),
          summary: z.string(),
          lead: z.string(),
          points: z.array(item),
          note: z.string().optional(),
        }),
      )
      .optional(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
    qualify: z.object({ heading: z.string(), text: z.string() }).optional(),
    roles: z.object({ heading: z.string(), items: z.array(item) }).optional(),
    cases: z.array(item.extend({ problem: z.string(), result: z.string(), draft: z.boolean().default(true) })).optional(),
    casesNote: z.string().optional(),
    timeline: z.array(z.object({ when: z.string(), title: z.string(), text: z.string() })).optional(),
    compare: z
      .object({
        heading: z.string(),
        intro: z.string().optional(),
        columns: z.tuple([z.string(), z.string()]),
        rows: z.array(z.object({ label: z.string(), hire: z.string(), me: z.string() })),
      })
      .optional(),
  }),
});

export const collections = { pages };
