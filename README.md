# viktoriousgroup.com

Website for Viktorious Group. Astro (static) + TypeScript + Tailwind, hosted on Vercel.

## Edit text

- Page text: `src/content/pages/<lang>/*.md` for `en`, `no`, `sr` (frontmatter = headlines, tiles, steps; body = longer text).
- Menu, buttons, section headings, footer labels: `src/i18n/index.ts`.
- Norwegian and Serbian are drafts for review: see `docs/translations.md`.
- Company details, phones, email, LinkedIn, calendar, Tally form IDs: `src/data/site.ts`.
- Anything in `[square brackets]` is a placeholder and shows highlighted in yellow on the site.

## Commands

```sh
npm install
npm run dev          # local preview at http://localhost:4321
npm run build        # static site in dist/
npm run check:rules  # checks hard rules (banned names, wrong region words, prices) and page weight
```

## Status

Phase 1: English pages Home, For buyers, For manufacturers, Contact, Company, Privacy, plus footer.
Phase 2 (started): every page also in Norwegian (`/no`) and Serbian Latin (`/sr`), with hreflang and the EN / NO / SR switcher. Text is a draft for review.
The site is set to `noindex` and `robots.txt` blocks crawlers until launch (Phase 3).

## Design (Dec 2026: dark tech)

The whole site uses one dark palette, set in `src/styles/global.css` under `@theme`:
background `#0B0B0B`, raised surfaces `#171717`, text `#FBFBFB`, accent `#6EC2FF`.
The primary button is a light fill; the accent is for small highlights. The token
names `fjord`, `paper` and `stone` are kept from the earlier light design.

There is also a light theme in browns (`#2B1B16`, `#4A2C24`, `#704A35`, `#A77850`,
`#BCA38A`, `#E3D2BD`), set in the same file under `:root[data-theme="light"]`.
Visitors switch with the sun/moon button in the header (in the menu on phones).
Dark is the default; the choice is kept in the browser's
sessionStorage until the tab closes, so the sites need no cookie banner. In the
light theme the closing call to action and the footer stay dark brown (`.inverse`).
Use the colour tokens (`text-fjord`, `bg-elev`, `text-accent-ink`...) in new
templates, never fixed hex values, so both themes keep working.

## Viktorious Studio

Viktorious Studio is its own site (`studio/`) that shows the demos. Each demo is
one file in `src/content/studio/` (see the README there). Page text is in
`studio/src/content/pages/<lang>/`, with the home page in `home.md`.

## Legal pages

- Terms, cookie policy, and cancellation and refund policy: `src/content/legal/<lang>/`. One text per language, shown on all five sites. Links to all four legal pages are in every footer (`src/components/LegalLinks.astro`).
- Privacy notice: one per site, in its `content/pages/`, because each site collects different things. When a form changes, change the notice and `docs/forms.md` too.
- All of them are drafts until a lawyer has read them. Change the "Last updated" date when you change a text.
- Nothing may be stored in the visitor's browser, and nothing loaded from another company, before the visitor asks for it. Something that needs consent (analytics with cookies, an embedded map or video that loads by itself) also needs a consent question first.
- Where the photos come from: `docs/images.md`.

## Five sites in this repo

- **Viktorious Group** (repo root, `src/`): sales, customer service and trade. `npm run dev`, `npm run build`.
- **Viktorious AI** (`ai/`): AI solutions, in Serbian (default) and English. `npm run dev:ai`, `npm run build:ai`, `npm run check:ai`. Its Vercel project uses `ai` as root directory.
- **Viktorious Studio** (`studio/`): the demos, in Serbian (default) and English. `npm run dev:studio`, `npm run build:studio`, `npm run check:studio`. Its Vercel project uses `studio` as root directory.
- **Online brending** (`brend/`): what people see when they look up a business, with a ten-question self-check and a free review, in Serbian (default) and English. It leads to Studio, and Studio leads to AI. `npm run dev:brend`, `npm run build:brend`, `npm run check:brend`. Its Vercel project uses `brend` as root directory. Planned address: brend.viktoriousgroup.com.
- **Viktorious Sales** (`us/`): sales outsourcing for the US market, in American English only, without a language prefix in the address. `npm run dev:us`, `npm run build:us`, `npm run check:us`. Its Vercel project uses `us` as root directory. "Viktorious Sales" is a working name and no domain is chosen yet.

Texts of the US site are in `us/src/content/pages/`. It has its own header, footer and page templates in `us/src/`, and shares the colours, fonts, a few small components and the company details with `src/`. The interactive track on its home page (who does which stage) is set by `track` in `home.md`.

Pages and texts of the AI and Studio sites are in `ai/src/` and `studio/src/`. Components, styles and company details (`src/data/site.ts`) are shared from `src/`, so a change there shows on every site. Interface text used only on one of them is in `src/i18n/ai.ts` and `src/i18n/studio.ts`. Norwegian drafts, not published, are in `ai/drafts/no/` and `studio/drafts/no/`.

### Online brending

- Home page text: `brend/src/content/pages/<lang>/home.md`. Both languages must have the same fields, or the build stops.
- Statistics: only the ones in `brend/src/data/facts.ts`, each with its source. Do not add others without Ognjen's approval.
- It has its own header, footer and light blue theme (`brend/src/styles/brend.css`) and opens light. Links for campaigns: `#provera` and `#besplatan-pregled`.
- The free-review form posts to `brend/api/pregled.mjs`, a Vercel function that sends the request by email through Resend. Set `RESEND_API_KEY` and `REVIEW_TO` on the Vercel project. Until `viktoriousgroup.com` is verified in Resend, email only reaches the address of the Resend account itself; after that set `REVIEW_FROM`. Without the variables the form shows an error with the phone number. `npm run dev:brend` does not run the function.
- Sharing pictures: `public/og/brend-sr.png` and `brend-en.png`.

The sites link to each other through `siteUrls` in `src/data/site.ts`. When the real domains are connected, change them there, in the redirects in `vercel.json` and `ai/vercel.json`, and in the Viktorious AI links in `src/content/pages/`.
