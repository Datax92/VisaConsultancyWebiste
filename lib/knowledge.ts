// Knowledge base for the "Travel Guide" assistant (/travel-guide and the floating chat).
// Built only from the site's own data, so the assistant can't drift from what the pages say.
// selectContext() picks the chunks that match the question, up to ~32K characters.
import { COUNTRIES, feeText, ROUTE_LABEL, REGION_LABEL, type Country } from "./countries";
import { priceFor, priceText, priceKind, priceNote, INCLUDES } from "./prices";
import { ARTICLES } from "./pages";
import { articleHref, countryHref } from "./routes";
import { SITE, DROPBOX, isDropbox, PACKAGES, fmtPKR } from "./site";
import { groundFor, isStrict, isAsian, STRICT_REASONS, ASIAN_REASONS } from "./refusals";
import { TOOLS } from "./tools";

type Chunk = { id: string; keys: string; text: string; always?: boolean };

const norm = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}\s]/gu, " ");

function countryChunk(c: Country): Chunk {
  const p = priceFor(c);
  const g = groundFor(c);
  const opts = (p.options ?? []).map((o) => `${o.name}: ${o.pkr ? fmtPKR(o.pkr) : ""}${o.usd ? ` USD ${o.usd}` : ""}${o.note ? ` (${o.note})` : ""}`.trim());
  const reasons = isStrict(c) ? STRICT_REASONS : isAsian(c) ? ASIAN_REASONS : [];
  const lines = [
    `## ${c.name} visa for Pakistanis — page: ${countryHref(c)}`,
    c.advisory ? `TRAVEL ADVISORY: ${c.advisory}. We do not arrange leisure travel there now.` : "",
    `Region: ${REGION_LABEL[c.region]}. Route: ${ROUTE_LABEL[c.route]}. Apply at: ${c.applyAt}. Official portal: ${c.portal}`,
    `Official fee: ${feeText(c.fee)}${c.feeExtra ? `; ${c.feeExtra}` : ""}. Processing: ${c.processing}. Stay: ${c.stay}.`,
    `Our price: ${priceText(p)} — ${priceKind(p)} (${priceNote(p)}).${opts.length ? ` Options: ${opts.join("; ")}.` : ""}`,
    p.detail?.docs?.length ? `Documents: ${p.detail.docs.join("; ")}` : "",
    p.detail?.business?.length ? `Business owners also: ${p.detail.business.join("; ")}` : "",
    p.detail?.job?.length ? `Employees also: ${p.detail.job.join("; ")}` : "",
    p.detail?.notes?.length ? `Notes: ${p.detail.notes.join("; ")}` : "",
    c.extraDocs?.length ? `Extra documents: ${c.extraDocs.join("; ")}` : "",
    `Suggested bank balance (solo): ${c.funds}. Interview: ${c.interview ? "yes" : "no"}. Biometrics: ${c.biometrics ? "yes" : "no"}.`,
    c.shortcut ? `Shortcut: ${c.shortcut}` : "",
    isDropbox(c.slug) ? `Our sister company ${DROPBOX.company} is an authorised visa drop box for ${c.name}.` : "",
    g ? `Refusal ground on letters: ${g.letter}. ${g.means} Fix: ${g.fix}` : "",
    reasons.length ? `Common refusal reasons: ${reasons.join("; ")}.` : "",
    `Tip: ${c.tip}`,
    `About: ${c.intro} Best time: ${c.bestTime}. Flights: ${c.flight}. Places: ${c.places.join(", ")}.`,
  ];
  return { id: `c:${c.slug}`, keys: norm(`${c.name} ${c.slug.replace(/-/g, " ")} ${c.capital} ${REGION_LABEL[c.region]}`), text: lines.filter(Boolean).join("\n") };
}

function articleChunk(a: (typeof ARTICLES)[number]): Chunk {
  const body = a.sections.map((s) => [
    `### ${s.h}`,
    ...(s.p ?? []),
    ...(s.list ?? []).map((x) => `- ${x}`),
    ...(s.steps ?? []).map((x) => `- ${x.t}: ${x.d}`),
    ...(s.table ? [s.table.head.join(" | "), ...s.table.rows.map((r) => r.join(" | "))] : []),
  ].join("\n")).join("\n");
  const faqs = a.faqs.slice(0, 8).map((f) => `Q: ${f.q}\nA: ${f.a}`).join("\n");
  return {
    id: `a:${a.slug}`,
    keys: norm(`${a.title} ${a.h1} ${a.slug.replace(/-/g, " ")} ${a.eyebrow}`),
    text: `## ${a.h1} — page: ${articleHref(a)}\n${a.lead}\n${body}\n${faqs}`,
  };
}

const BASE: Chunk = {
  id: "site", keys: "", always: true,
  text: [
    `## About ${SITE.name} (${SITE.url})`,
    `Visit, tourist, family and short business visas for Pakistani passport holders. No work permits, study visas or immigration files (for those, our sister site osconsultants.pk).`,
    `Office: ${SITE.address.street}, ${SITE.address.city}. Hours: ${SITE.hours}. One office only; clients in other cities are served on WhatsApp and by courier.`,
    `Phone: ${SITE.phone}. Mobile: ${SITE.mobile}. WhatsApp: ${SITE.whatsapp}. Email: ${SITE.email}.`,
    `Authorised drop box (through ${DROPBOX.company}): ${DROPBOX.countries.map((s) => DROPBOX.names[s]).join(", ")}.`,
    `Pricing model: one price per country. All-inclusive prices include the embassy fee and our processing fee (${INCLUDES["all-in"].join(", ")}). File-processing prices (USA, UK, Canada, Australia, NZ, Schengen, Turkey) cover ${INCLUDES.file.join(", ")}; the embassy / visa-centre fee is paid separately. Full list: /pricing.`,
    `Starting service fees for countries not on the price list: ${Object.values(PACKAGES).map((p) => `${p.label} from ${fmtPKR(p.from)}`).join("; ")}.`,
    `Official fees in PKR are approximate, last checked ${SITE.feesCheckedOn}.`,
    `Free tools: ${TOOLS.map((t) => `${t.name} (${t.href})`).join("; ")}.`,
    `Useful pages: /pricing, /contact, /visit-us, /services/visa-refusal-review, /blog/visa-rejection-reasons, /ur/visa-rejection-reasons (Urdu).`,
  ].join("\n"),
};

const CHUNKS: Chunk[] = [BASE, ...COUNTRIES.map(countryChunk), ...ARTICLES.map(articleChunk)];

// Common spellings and Urdu/Roman Urdu words people type, mapped to country slugs.
const ALIASES: Record<string, string[]> = {
  "united-states": ["usa", "us", "america", "amrica", "امریکہ"], "united-kingdom": ["uk", "england", "britain", "london", "برطانیہ"],
  "dubai-uae": ["dubai", "uae", "emirates", "دبئی"], "saudi-arabia": ["saudi", "ksa", "سعودی"], turkey: ["turkiye", "türkiye", "ترکی"],
  canada: ["کینیڈا"], australia: ["آسٹریلیا"], malaysia: ["ملائیشیا"], thailand: ["تھائی"], china: ["چین"], japan: ["جاپان"],
  "south-korea": ["korea", "کوریا"], schengen: ["europe", "یورپ", "شینگن"],
  germany: ["جرمنی"], italy: ["اٹلی"], france: ["فرانس"], spain: ["سپین", "اسپین"], azerbaijan: ["آذربائیجان"], "sri-lanka": ["سری لنکا"],
  // guides
  "visa-rejection-reasons": ["refused", "rejected", "rejection", "refusal", "reject", "ریجیکٹ", "ریجیکشن", "ریفیوز", "انکار"],
  "visa-refusal-review": ["refused", "rejected", "refusal letter", "ریجیکٹ", "ریفیوز"],
  "bank-statement-for-visa-pakistan": ["bank statement", "balance", "بینک", "بیلنس", "statement"],
  "travel-history-for-visa": ["travel history", "first time", "fresh passport", "new passport", "ٹریول ہسٹری", "نیا پاسپورٹ"],
};
const ALIAS_N: Record<string, string[]> = Object.fromEntries(Object.entries(ALIASES).map(([k, v]) => [k, v.map((a) => norm(a).trim())]));

const STOP = new Set("the a an and or of for to in on is are i my me we our you your how what which when visa visas pakistan pakistani from can do does need much price fee".split(" "));

export function selectContext(queries: string[], budget = 32000): string {
  const words = [...new Set(queries.flatMap((q) => norm(q).split(/\s+/)).filter((w) => w.length > 1 && !STOP.has(w)))];
  const text = ` ${norm(queries.join(" ")).replace(/\s+/g, " ")} `; // padded, so aliases match whole words only
  const score = (c: Chunk) => {
    let s = 0;
    for (const w of words) {
      if (c.keys.includes(w)) s += w.length > 3 ? 6 : 3;
      else if (w.length > 3 && c.text.toLowerCase().includes(w)) s += 1;
    }
    const slug = c.id.slice(2);
    for (const a of ALIAS_N[slug] ?? []) if (a && text.includes(` ${a} `)) s += 10;
    if (slug === "schengen-visa-from-pakistan" && [...ALIAS_N.schengen, "schengen"].some((a) => text.includes(` ${a} `))) s += 10;
    if (queries[0] && norm(queries[0]).split(/\s+/).some((w) => w.length > 3 && c.keys.includes(w))) s += 4; // newest question weighs most
    return s;
  };
  const ranked = CHUNKS.filter((c) => !c.always).map((c) => ({ c, s: score(c) })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s);
  let out = BASE.text;
  for (const { c } of ranked) {
    if (out.length + c.text.length > budget) continue;
    out += "\n\n" + c.text;
  }
  return out;
}
