// Page texts of the Online brending site, one file per language and page.
// home.md must have the same fields in every language; the build stops if not.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { legalFrom } from '../../src/content.config';

const sw = z.object({ legend: z.string(), bad: z.string(), good: z.string() });
const row = z.object({ title: z.string(), text: z.string() });

const home = z.object({
  title: z.string(),
  description: z.string(),
  hero: z.object({ heading: z.string(), lead: z.string(), button: z.string(), second: z.string(), switch: sw }),
  path: z.object({ heading: z.string(), lose: z.string(), steps: z.array(z.object({ name: z.string(), does: z.string(), lose: z.string() })).length(5), closing: z.string() }),
  ai: z.object({
    heading: z.string(),
    then: z.array(z.string()).length(3),
    after: z.string(),
    switch: sw,
    question: z.string(),
    badAnswer: z.string(), badNote: z.string(),
    goodAnswer: z.string(), goodNote: z.string(),
    label: z.string(),
    usesHeading: z.string(), uses: z.array(z.string()),
    key: z.string(),
    tryHeading: z.string(), tryBefore: z.string(), blank1: z.string(), tryMid: z.string(), blank2: z.string(), tryAfter: z.string(), tryEnd: z.string(),
    copy: z.string(), copied: z.string(), copyFail: z.string(),
    factsHeading: z.string(), factsNote: z.string(),
  }),
  brand: z.object({ heading: z.string(), text: z.array(z.string()), parts: z.array(row).length(3) }),
  identity: z.object({ heading: z.string(), lead: z.string(), today: z.string(), items: z.array(z.object({ title: z.string(), why: z.string(), today: z.string() })).length(6) }),
  compare: z.object({
    heading: z.string(), before: z.string(), after: z.string(), label: z.string(), closing: z.string(),
    rows: z.array(z.object({ label: z.string(), before: z.string(), after: z.string() })),
    photoBefore: z.string(), photoAfter: z.string(),
  }),
  check: z.object({
    heading: z.string(), lead: z.string(), yes: z.string(), no: z.string(), unsure: z.string(),
    progress: z.string(), back: z.string(), noscript: z.string(), phoneLabel: z.string(),
    questions: z.array(z.object({ q: z.string(), fixTitle: z.string(), fix: z.string() })).length(10),
    score: z.string(), high: z.string(), mid: z.string(), low: z.string(),
    fixesHeading: z.string(), review: z.string(), again: z.string(),
  }),
  skip: z.object({ heading: z.string(), lead: z.string(), cases: z.array(row), stillHeading: z.string(), still: z.string() }),
  review: z.object({
    heading: z.string(), text: z.string(),
    firm: z.string(), place: z.string(), contact: z.string(), contactHint: z.string(),
    send: z.string(), sending: z.string(), reply: z.string(), consentBefore: z.string(), consentLink: z.string(), consentRequired: z.string(), phoneBefore: z.string(),
    required: z.string(), badContact: z.string(), success: z.string(), successText: z.string(), error: z.string(), noscript: z.string(),
  }),
  studio: z.object({ heading: z.string(), text: z.string(), link: z.string() }),
});

const pages = defineCollection({
  loader: glob({ pattern: ['*/company.md', '*/privacy.md'], base: './src/content/pages' }),
  schema: z.object({ title: z.string(), description: z.string(), heading: z.string(), lead: z.string(), status: z.string() }),
});
const homes = defineCollection({ loader: glob({ pattern: '*/home.md', base: './src/content/pages' }), schema: home });
const legal = legalFrom('../src/content/legal');
export const collections = { pages, homes, legal };
