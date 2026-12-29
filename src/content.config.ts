import { defineCollection, z, type SchemaContext } from 'astro:content';
import { glob } from 'astro/loaders';

// Each page's text lives in src/content/pages/<lang>/<page>.md.
// Frontmatter holds short structured text (headlines, tiles, steps);
// the Markdown body holds the longer prose.
const item = z.object({ title: z.string(), text: z.string(), href: z.string().optional() });

export const pageSchema = z.object({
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
          link: z.object({ label: z.string(), href: z.string() }).optional(),
        }),
      )
      .optional(),
    together: z.object({ heading: z.string(), lead: z.string().optional(), items: z.array(item) }).optional(),
    combos: z
      .object({
        heading: z.string(),
        lead: z.string().optional(),
        items: z.array(z.object({ title: z.string(), before: z.string(), parts: z.array(z.string()), after: z.string(), focus: z.string() })),
      })
      .optional(),
    human: z.object({ heading: z.string(), text: z.string() }).optional(),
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
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: pageSchema,
});

// Viktorious Studio demos: one file per demo in src/content/studio/, with the
// title and summary in all three languages. See src/content/studio/README.md.
const demoText = z.object({ title: z.string(), summary: z.string() });
export const studioSchema = ({ image }: SchemaContext) => z.object({
    order: z.number().default(100),
    // Full link to the demo. Leave empty while the demo is not public yet.
    url: z.string().url().optional().or(z.literal('')),
    status: z.enum(['live', 'soon']).default('soon'),
    tags: z.array(z.string()).default([]),
    // Several examples behind one card (e.g. one per trade). The card then opens a picker.
    choices: z.array(z.object({ url: z.string().url(), image: image().optional(), en: z.string(), no: z.string(), sr: z.string() })).default([]),
    // Hidden from the site while true.
    draft: z.boolean().default(false),
    en: demoText,
    no: demoText,
    sr: demoText,
});

const studio = defineCollection({
  loader: glob({ pattern: ['**/*.md', '!README.md'], base: './src/content/studio' }),
  schema: studioSchema,
});

// Terms, cookie policy and refund policy: one text per language, shown on all
// five sites. Links between them are relative (../privacy/), so they work with
// and without a language in the address.
export const legalFrom = (base: string) => defineCollection({
  loader: glob({ pattern: '*/*.md', base }),
  schema: z.object({ title: z.string(), description: z.string(), heading: z.string(), lead: z.string(), status: z.string() }),
});
const legal = legalFrom('./src/content/legal');

export const collections = { pages, studio, legal };
