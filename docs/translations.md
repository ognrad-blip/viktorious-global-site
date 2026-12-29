# Norwegian and Serbian versions: draft for Ognjen's review

Status: **draft**. The Norwegian (`/no`) and Serbian (`/sr`, Latin script) text was
written from the English pages on 29 Nov 2026. Ognjen reviews and corrects both
before launch. The draft status is not shown on the public pages.

## Where the text is

| What | File |
| --- | --- |
| Page text (headlines, tiles, steps, FAQ, body) | `src/content/pages/no/*.md`, `src/content/pages/sr/*.md` |
| Terms, cookies, cancellation and refunds (added 29 Dec 2026) | `src/content/legal/no/*.md`, `src/content/legal/sr/*.md` |
| Short interface text (menu, buttons, section headings, footer, form field lists) | `src/i18n/index.ts` (`no` and `sr` blocks) |
| Company details (one place for all languages) | `src/data/site.ts` |

Each Markdown file mirrors the English file with the same name. When you change
the English, change the other two as well.

## Word choices to check

| English | Norwegian | Serbian |
| --- | --- | --- |
| Scandinavia / Scandinavian | Skandinavia / skandinavisk | Skandinavija / skandinavski |
| landed cost | levert pris (frakt og toll) | cena franko kupac (prevoz i carina) |
| market report | markedsrapport | izveštaj o tržištu |
| discovery (about a month) | kartlegging | istraživanje |
| retainer | fast månedlig honorar | mesečni paušal |
| commission | provisjon | provizija |
| shortlist | kortliste | uži izbor |
| first article | førsteartikkel | prvi komad iz proizvodnje |
| NDA | taushetserklæring / taushetsplikt (NDA) | ugovor o poverljivosti (NDA) |
| lead generation / pipeline | leadgenerering / salgspipeline | pronalaženje kupaca / prodajni proces |
| proof of origin | opprinnelsesbevis | dokaz o poreklu |
| mergers and acquisitions | fusjoner og oppkjøp | spajanja i preuzimanja |
| intermediary and coordinator (never the word for consultant-in-M&A) | mellomledd og koordinator | posrednik i koordinator |
| cable harnesses | kabelsett | kablovski setovi |
| metal fabrication and machining | metallbearbeiding og maskinering | metaloprerada i mašinska obrada |
| more services | flere tjenester | ostale usluge |
| sales strategy and consulting | salgsstrategi og konsulentbistand | prodajna strategija i konsalting |
| prospecting | prospektering | pronalaženje kupaca |
| booked meetings | bookede møter | zakazani sastanci |
| close the deal | ta salget i mål (not "lukke salget") | dovesti posao do potpisa |
| customer service | kundeservice | korisnička podrška |
| data processing agreement | databehandleravtale | ugovor o obradi podataka |
| AI product managers and developers | AI-produktledere og utviklere | AI produkt menadžeri i programeri |
| customer service centre | kundesenter | centar za korisničku podršku |
| at Serbian cost levels | med serbisk kostnadsnivå | po srpskim cenama |

Serbian addresses the reader with lowercase *vi* (web copy to many readers).
Norwegian uses *du*, and *dere* where a company is meant.

## Things I decided that you may want to change

- URLs stay the same in all languages (`/no/trade/buyers/`, `/sr/trade/manufacturers/`), only the
  language part changes. Localised URLs (e.g. `/no/handel/innkjopere/`) can come in Phase 3.
- The Norwegian manufacturer page keeps the Serbian line "Zakažite besplatan prvi
  sastanak." under the button, as on the English page. The Serbian page uses it as
  the button itself.
- The Serbian privacy notice cites the matching article of the Serbian law
  (čl. 12 st. 1 ZZPL) next to each GDPR legal basis. Still marked for lawyer review.
- City names: Göteborg and København in Norwegian, Geteborg and Kopenhagen in Serbian.
- `/` redirects to `/no/` since 2 Dec 2026: Norwegian is the main language, because the main offers (B2B sales and customer service in Norwegian) are for Norwegian companies. English and Serbian are the side versions.

## Address rules (from 2 Dec 2026)

- Norwegian: *dere* on the pages for companies (home, sales, customer service, team, contact, AI). *du* only on the trade pages, where I speak to one buyer or manufacturer.
- Each language is written to read naturally on its own. The message must match across languages; the wording does not have to.
