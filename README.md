# Visa Consultancy (visaconsultancy.pk)

Visit-visa consultancy website for Pakistani travellers, based in Blue Area, Islamabad.
Built with Next.js as a static export: every page is plain HTML in `out/`, ready for Vercel or any static host.

**572 pages in the sitemap**, all linked internally (at least 3 links each):

| Section | Pages | URL |
|---|---|---|
| Country visit-visa pages | 193 | `/countries/<country>-visit-visa-from-pakistan` (Schengen: `-visa-from-pakistan`) |
| Visa consultant pages (Islamabad + "best") | 179 | `/consultants/<country>-visa-consultant-in-islamabad` |
| Visa requirements pages | 65 | `/requirements/<slug>` |
| Guides | 36 | `/blog/<slug>` |
| Travel tools and currency converters | 26 | `/tools/...` |
| B2B (travel agents, by city) | 22 | `/b2b/<city>` |
| Services | 13 | `/services/<slug>` |
| City pages | 7 | `/locations/<city>` |
| Region and visa-type hubs, core pages | 31 | root, e.g. `/schengen-visa-from-pakistan`, `/pricing` |

## Prices

One price per country, with no Basic / Standard / Premium packages. Source: the O.S Travels & Tours list on ostravels.com (December 2026) and the owner's rate sheet.

- **All-inclusive** (embassy fee + our processing fee in one price): Thailand PKR 18,000, Malaysia 13,000, Vietnam 15,000, Nepal 15,000, Singapore from 18,000, Indonesia from 28,000, and about 25 more. Each has its options (urgent, longer stay, minors), documents, processing time, validity and stay.
- **Visa file processing** (embassy / visa-centre fee paid separately): Schengen from 40,000, UK 75,000, USA from 35,000, Canada 50,000, Australia 50,000, New Zealand 45,000, Turkey 15,000.
- **Other countries**: starting service fee by band, embassy fee extra, exact quote on WhatsApp.

## Commands

- `npm run dev`: local dev server
- `npm run build`: static export to `out/`
- `npm start`: serve `out/` locally
- `npm run check`: content quality gate (word counts, FAQ counts, duplicates, similarity)

## Where to edit

| What | File |
|---|---|
| **Visa prices**, options, documents, processing, validity | `lib/prices.ts` |
| Starting fee for countries not on the price list | `lib/site.ts` → `PACKAGES` |
| Business details, phone, address, our other websites, drop box | `lib/site.ts` |
| Country data: official fees, routes, processing, tips | `lib/countries.ts`, `lib/countries-more.ts` |
| Exchange rates for the ≈ PKR figures | `lib/countries.ts` → `RATES` |
| Hubs, services, guides, city pages | `lib/pages.ts` |
| Consultant and requirements pages | `lib/consultants.ts`, `lib/requirements.ts` |
| FAQ wording | `lib/faqs.ts` |
| Privacy / terms / disclaimer | `lib/legal.ts` |
| Sitemap | `app/sitemap.ts` |
| Redirects and headers | `vercel.json` |
| Design | `app/globals.css` |

## Keep up to date

1. Prices in `lib/prices.ts`: re-check against ostravels.com whenever its list changes.
2. Official fees in `lib/countries.ts`: approximate, last checked December 2026; re-check monthly.
3. Pages flagged `verify: true` use default fees or rules: check them as you go.
4. Countries under a travel advisory show no prices or service buttons.
5. Authorised drop box (O.S Travels & Tours): Malaysia, Thailand, Indonesia, Vietnam, Singapore (`DROPBOX` in `lib/site.ts`).
6. Search Console: submit `https://www.visaconsultancy.pk/sitemap.xml` and watch the Pages report.

## Travel Guide (visa assistant)

- Full page `/travel-guide` plus a floating "Travel Guide" button on every page; both share one conversation (browser session only).
- No AI service and no API key. `lib/guide-data.ts` builds `/travel-guide.json` at build time from the site's own data: every country's price, what it includes, documents, official fee, processing time, stay, bank balance, refusal ground and reasons, plus the guides.
- `components/guide-engine.ts` answers in the browser: it finds the country (English, Roman Urdu or Urdu names) and the topic (price, documents, process, time, refusal, bank balance, contact) and builds the answer from that data, with a link to the page.
- To teach it a new name for a country, add it to `ALIASES` in `lib/guide-data.ts`; new words for a topic go in `INTENTS` in `components/guide-engine.ts`. Prices and documents update automatically from `lib/prices.ts` and `lib/countries.ts`.
