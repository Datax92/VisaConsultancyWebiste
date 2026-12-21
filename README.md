# Visa Consultants — Next.js static site

~156 pages: 98 country visit-visa pages, 15 hubs, 9 services, 18 guides, 6 city pages,
an agency-comparison page and core pages. Each country page has 24–30 FAQs.

## Commands
- `npm run dev` — local dev server
- `npm run build` — static export to `out/` (deploy `out/` to Vercel, Netlify or any host)
- `npm run check` — content quality gate (word counts, FAQ counts, duplicates, similarity)

## Where to edit
| What | File |
|---|---|
| Business details, domain, phone, our other websites | `lib/site.ts` |
| **Our service prices** (packages A–D) | `lib/site.ts` → `PACKAGES` |
| Country data: official fees, routes, processing, tips | `lib/countries.ts` |
| Exchange rates for the ≈ PKR figures | `lib/countries.ts` → `RATES` |
| Hubs, services, guides, city pages, competitor list | `lib/pages.ts` |
| FAQ wording | `lib/faqs.ts` |
| Privacy / terms / disclaimer | `lib/legal.ts` |
| Design | `app/globals.css` |

## Before launch (REVIEW)
1. Domain visaconsultants.pk and email info@visaconsultants.pk are confirmed — make sure the mailbox is set up.
2. `NETWORK` domains — confirm osconsultants.pk, ostravels.com, ostravels.pk.
3. `PACKAGES` prices — the current figures are suggested starting prices.
4. Official fees in `lib/countries.ts` — approximate, last checked December 2026; re-check monthly.
5. Have `lib/legal.ts` reviewed by your legal adviser.
6. Publish in batches if possible, and watch indexing in Search Console.

## Structure update (December 2026)

URLs: `/countries/<country>-visit-visa-from-pakistan`, `/services/<slug>`, `/blog/<slug>`, `/locations/<city>`, hubs at the root.
New pages: `/tools` + 5 tools (visa checker, profile assessment, refusal decoder, Schengen 90/180, cost calculator), `/passport-index`, `/official-links`, `/visa-trends-report`, `/services`, `/blog`, `/locations`, `/editorial-policy`, `/sources`.

### REVIEW before launch
- 94 newer country pages are flagged `verify: true`: fees/rules are defaults or "set by the embassy". Check them, or publish them in batches.
- 14 countries are under travel advisories: no prices or service CTAs are shown on those pages.
- The content check shows 94 page pairs above 70% similarity (max 78%), mostly rarely visited African and Latin American countries that share defaults. Add real local detail to these pages as you verify them.
- Arrival-card guides (MDAC, TDAC, SG Arrival Card, IMUGA) and DS-160/UK/Canada fees: re-check before launch.
- If you move to a host with redirects, redirect old root-level country/guide URLs to the new folders.
- Authorised drop box: O.S Travels & Tours for Malaysia, Indonesia, Vietnam, Singapore (`DROPBOX` in lib/site.ts). Add any other countries to that list.
- Country URLs now use `-visit-visa-from-pakistan` (matches the main search query).
