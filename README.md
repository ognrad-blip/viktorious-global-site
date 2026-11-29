# viktoriousglobal.com

Website for Viktorious Global. Astro (static) + TypeScript + Tailwind, hosted on Vercel.

## Edit text

- Page text: `src/content/pages/en/*.md` (frontmatter = headlines, tiles, steps; body = longer text).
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
The site is set to `noindex` and `robots.txt` blocks crawlers until launch (Phase 3).
