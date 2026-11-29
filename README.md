# viktoriousglobal.com

Website for Viktorious Global. Astro (static) + TypeScript + Tailwind, hosted on Vercel.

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
