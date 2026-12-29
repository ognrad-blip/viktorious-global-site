import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { legalFrom, pageSchema } from '../../src/content.config';

const item = z.object({ title: z.string(), text: z.string() });
// Who does a stage: our team, both together, or the client.
const owner = z.enum(['us', 'both', 'you']);

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: pageSchema.extend({
    // Home: the handoff track. Every mode names an owner for each stage, in order.
    track: z
      .object({
        label: z.string(),
        stages: z.array(z.string()),
        modes: z.array(z.object({ name: z.string(), owners: z.array(owner), us: z.string(), you: z.string() })),
      })
      .refine((t) => t.modes.every((m) => m.owners.length === t.stages.length), 'every mode needs one owner per stage')
      .optional(),
    // Home: one example lead, followed from list to handoff.
    story: z
      .object({
        heading: z.string(),
        lead: z.string(),
        note: z.string(),
        steps: z.array(item.extend({ rows: z.array(z.object({ k: z.string(), v: z.string() })) })),
      })
      .optional(),
    hours: z.object({ heading: z.string(), text: z.string(), note: z.string() }).optional(),
    people: z.object({ heading: z.string(), text: z.string() }).optional(),
    norway: z.object({ heading: z.string(), text: z.string() }).optional(),
    // Services page.
    offers: z
      .array(z.object({ id: z.string(), title: z.string(), short: z.string(), text: z.string(), get: z.array(z.string()), need: z.string() }))
      .optional(),
    extras: z.object({ heading: z.string(), items: z.array(item.extend({ href: z.string(), label: z.string() })) }).optional(),
    // How it works page.
    approve: z.object({ heading: z.string(), text: z.string() }).optional(),
    lists: z.object({ heading: z.string(), items: z.array(item) }).optional(),
    rules: z.object({ heading: z.string(), lead: z.string(), items: z.array(item), note: z.string() }).optional(),
  }),
});

const legal = legalFrom('../src/content/legal');
export const collections = { pages, legal };
