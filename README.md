# Visa Consultancy (visaconsultancy.pk)

Visit-visa consultancy website for Pakistani travellers, based in Blue Area, Islamabad.
Built with Next.js on Vercel. Every page is prerendered to static HTML at build time; the only server code is `/api/chat`, the Travel Guide AI assistant.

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
- `npm run build`: production build (all pages prerendered)
- `npm start`: run the production build locally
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

## Travel Guide (AI assistant)

- Full page `/travel-guide` plus a floating "Travel Guide" button on every page; both share one conversation (browser session only).
- `app/api/chat/route.ts` calls Gemini 2.5 Flash. `lib/knowledge.ts` builds its knowledge from the site's own data (countries, prices, guides, refusal reasons) and sends only the parts that match the question.
- It answers only from that data, declines work and study visas, and replies in English, Urdu or Roman Urdu.
- **Setup:** add `GEMINI_API_KEY` in Vercel → Project → Settings → Environment Variables (Production), then redeploy. Until the key is set, the floating button is hidden and the page shows a WhatsApp note. Never put the key in the repo.
