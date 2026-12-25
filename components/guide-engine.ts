// Travel Guide answer engine. Runs in the browser, no AI service: it finds the country and the
// topic in the question (English, Roman Urdu or Urdu) and answers from /travel-guide.json.
import type { GuideCountry, GuideData } from "@/lib/guide-data";

let dataPromise: Promise<GuideData> | null = null;
export function loadGuide(): Promise<GuideData> {
  dataPromise ??= fetch("/travel-guide.json").then((r) => { if (!r.ok) throw new Error("data"); return r.json(); });
  dataPromise.catch(() => { dataPromise = null; });
  return dataPromise;
}

const norm = (s: string) => ` ${s.toLowerCase().replace(/[^\p{L}\p{N}.]+/gu, " ").replace(/\s+/g, " ").trim()} `;
/** Multi-word phrases match anywhere; words of 4+ letters also match as a prefix ("document" → "documents"); short ones only whole. */
const has = (text: string, words: string[]) => words.some((w) => w.includes(" ") ? text.includes(` ${w} `) || text.includes(` ${w}`) : w.length >= 4 ? text.includes(` ${w}`) : text.includes(` ${w} `));
const TOPICAL = ["price", "docs", "process", "time", "stay", "refusal", "bank", "interview", "tip"];

const INTENTS: Record<string, string[]> = {
  price: ["price", "prices", "cost", "costs", "charges", "charge", "fee", "fees", "rate", "rates", "kitne paise", "kitna kharcha", "kitni fee", "kitne ka", "paise", "paisay", "qeemat", "kharcha", "rupees", "pkr", "how much", "قیمت", "فیس", "خرچہ", "پیسے"],
  docs: ["document", "documents", "docs", "doc", "papers", "paper", "requirement", "requirements", "checklist", "required", "kaghzat", "kagzat", "kaghzaat", "documents chahiye", "کاغذات", "دستاویزات", "ڈاکومنٹس", "requirment"],
  process: ["process", "procedure", "apply", "applying", "application", "how to apply", "how do i apply", "steps", "kaise", "kese", "tareeqa", "طریقہ", "اپلائی", "کیسے", "where"],
  time: ["processing", "time", "days", "weeks", "how long", "kitne din", "kitna time", "kab tak", "duration", "وقت", "دن"],
  stay: ["stay", "validity", "valid", "how many days can", "رہ سکتے"],
  refusal: ["refused", "refusal", "reject", "rejected", "rejection", "denied", "214b", "214 b", "v 4.2", "179b", "179 b", "ریجیکٹ", "ریجیکشن", "انکار", "ریفیوز"],
  bank: ["bank", "balance", "statement", "funds", "maintenance", "بینک", "بیلنس"],
  interview: ["interview", "biometric", "biometrics", "fingerprints", "انٹرویو"],
  contact: ["contact", "office", "address", "phone", "number", "whatsapp", "location", "timing", "timings", "email", "visit you", "دفتر", "نمبر", "پتہ"],
  hello: ["hi", "hello", "salam", "salaam", "aoa", "assalam", "asalam", "hey", "سلام"],
  work: ["work visa", "work permit", "job", "jobs", "study", "student", "naukri", "employment visa", "immigration", "pr", "نوکری"],
  tip: ["tip", "tips", "advice", "suggest", "mashwara"],
};
const intentsOf = (t: string) => Object.keys(INTENTS).filter((k) => has(t, INTENTS[k]));

function countriesIn(t: string, data: GuideData): GuideCountry[] {
  const found: { c: GuideCountry; at: number; len: number }[] = [];
  for (const c of data.countries) {
    for (const a of c.a) {
      const i = t.indexOf(` ${a.toLowerCase()} `);
      if (i >= 0) { found.push({ c, at: i, len: a.length }); break; }
    }
  }
  // drop a short match inside a longer one ("guinea" inside "papua new guinea")
  const keep = found.filter((f) => !found.some((o) => o !== f && o.len > f.len && o.at <= f.at && o.at + o.len >= f.at + f.len));
  return keep.sort((x, y) => x.at - y.at).map((f) => f.c).slice(0, 3);
}

const link = (label: string, href: string) => `[${label}](${href})`;
const bullets = (xs: string[], max = 14) => xs.slice(0, max).map((x) => `- ${x}`).join("\n");

function priceAns(c: GuideCountry) {
  const lines = [`**${c.n} visa price: ${c.price.t}** (${c.price.kind.toLowerCase()}: ${c.price.note.toLowerCase()}).`];
  if (c.price.opts.length) lines.push("Options:", bullets(c.price.opts));
  if (c.price.kind !== "All-inclusive price") lines.push(`Official fee, paid separately: **${c.fee}**${c.feeX ? ` (${c.feeX})` : ""}.`);
  lines.push(`What's included: ${c.price.inc.slice(0, 5).join(", ").toLowerCase()}.`);
  return lines.join("\n");
}
function docsAns(c: GuideCountry) {
  const lines = [`**Documents for the ${c.n} visa:**`, bullets(c.docs)];
  if (c.job.length) lines.push("**If you're employed, also:**", bullets(c.job, 6));
  if (c.biz.length) lines.push("**If you run a business, also:**", bullets(c.biz, 6));
  if (c.notes.length) lines.push(bullets(c.notes, 4));
  return lines.join("\n");
}
function processAns(c: GuideCountry) {
  return [
    `**How the ${c.n} visa works:** ${c.route}.`,
    `- Apply at: ${c.at}`,
    `- Processing time: **${c.proc}**`,
    `- Stay allowed: ${c.stay}`,
    `- Interview: ${c.iv ? "yes" : "no"} · Biometrics: ${c.bio ? "yes" : "no"}`,
    c.dz ? `- We submit through our sister company's authorised drop box.` : "",
    `With us: send your documents on WhatsApp, we check them and prepare the file, then submit and keep you updated until the decision.`,
  ].filter(Boolean).join("\n");
}
const timeAns = (c: GuideCountry) => `**${c.n} visa processing time: ${c.proc}.** Stay allowed: ${c.stay}. Apply at: ${c.at}.`;
const stayAns = (c: GuideCountry) => `**${c.n}: ${c.stay}.** Processing takes ${c.proc}.`;
const bankAns = (c: GuideCountry) => `**Suggested bank balance for ${c.n} (one traveller): ${c.funds}.** Use a 6-month statement with a maintenance certificate, and be ready to explain any large deposit with a document.`;
const ivAns = (c: GuideCountry) => `**${c.n}:** interview ${c.iv ? "**required**" : "not usually required"}; biometrics ${c.bio ? "**required**" : "not required"}. Apply at: ${c.at}.`;
function refusalAns(c: GuideCountry) {
  const lines: string[] = [];
  if (c.g) lines.push(`**${c.n} refusals usually quote: ${c.g.letter}.** ${c.g.means}`, `**How to fix it:** ${c.g.fix}`);
  if (c.rs.length) lines.push(`**Common reasons we see for ${c.n}:**`, bullets(c.rs));
  if (!lines.length) lines.push(`For ${c.n}, refusals usually come from unexplained funds, documents that don't match, or a vague purpose of visit. Send us the refusal letter and we'll tell you what to fix.`);
  lines.push(link(`Why ${c.g?.anchor === "schengen" ? "Schengen" : c.n} visas get refused`, `/blog/visa-rejection-reasons${c.g ? `#${c.g.anchor}` : ""}`) + " · " + link("Refusal review service", "/services/visa-refusal-review"));
  return lines.join("\n");
}
function overview(c: GuideCountry) {
  return [
    `**${c.n} visa for Pakistanis:** ${c.route}.`,
    `- Our price: **${c.price.t}** (${c.price.note.toLowerCase()})`,
    `- Official fee: ${c.fee}`,
    `- Processing: ${c.proc}`,
    `- Stay: ${c.stay}`,
    `- Key documents: ${c.docs.slice(0, 4).join("; ")}`,
    c.sc ? `- Shortcut: ${c.sc}` : "",
    `Ask me about the documents, price, process or refusal reasons for ${c.n}.`,
  ].filter(Boolean).join("\n");
}

function contactAns(d: GuideData) {
  const s = d.site;
  return [`**${s.name}**, ${s.address}.`, `- WhatsApp: **${s.wa}**`, `- Phone: ${s.phone} · Mobile: ${s.mobile}`, `- Email: ${s.email}`, `- Hours: ${s.hours}`, link("Directions and map", "/visit-us")].join("\n");
}

function searchPages(t: string, d: GuideData) {
  const STOP = new Set(["what", "which", "does", "have", "with", "from", "your", "visa", "visas", "pakistan", "pakistani", "about", "need", "much", "where", "when", "this", "that", "there", "please", "tell"]);
  const words = t.trim().split(" ").filter((w) => w.length > 3 && !STOP.has(w));
  return d.pages.map((p) => ({ p, s: words.reduce((n, w) => n + (` ${p.k} `.includes(` ${w}`) ? 2 : 0) + (` ${p.t.toLowerCase()} `.includes(` ${w}`) ? 1 : 0), 0) }))
    .filter((x) => x.s > 1).sort((a, b) => b.s - a.s).slice(0, 3).map((x) => x.p);
}

/** Answer one question. `history` is the earlier user questions, newest last, for follow-ups like "and the documents?". */
export function answer(q: string, d: GuideData, history: string[] = []): string {
  const t = norm(q);
  let cs = countriesIn(t, d);
  const intents = intentsOf(t);
  const schengen = t.includes(" schengen ") || t.includes(" europe ") || t.includes(" شینگن ") || t.includes(" یورپ ");
  if (!cs.length && !schengen && intents.some((i) => TOPICAL.includes(i))) {
    // follow-up ("and the documents?"): use the last country the visitor asked about
    for (const h of [...history].reverse()) { const prev = countriesIn(norm(h), d); if (prev.length) { cs = prev.slice(0, 1); break; } }
  }
  const foot = `\nNeed help with your file? WhatsApp **${d.site.wa}**.`;

  if (intents.includes("work") && !intents.some((i) => ["price", "docs", "process", "refusal"].includes(i)))
    return `We handle **visit, tourist, family and short business visas only**, not work permits, job visas, study visas or immigration. For those, our sister company OS Consultants (osconsultants.pk) can help.`;

  if (!cs.length) {
    if (schengen) {
      const sch = d.countries.filter((c) => c.sch);
      const low = sch.map((c) => c.price.t).sort()[0];
      return [`**Schengen visa (29 countries, one €90 visa):** apply to the country where you'll spend the most nights.`,
        `- Our Schengen file processing: **${low}**, plus the official €90 fee`,
        `- Documents: ${sch[0].docs.slice(0, 5).join("; ")}`,
        `Tell me the country (e.g. "Germany visa documents") for exact details.`,
        link("Schengen visa guide", "/schengen-visa-from-pakistan") + " · " + link("Easiest Schengen country", "/blog/easiest-schengen-visa-for-pakistani")].join("\n") + foot;
    }
    if (intents.includes("contact")) return contactAns(d);
    if (intents.includes("refusal")) return [`**Why visas get refused:**`, "For the USA, UK, Schengen, Canada and Australia:", bullets(d.strict), "For Asian sticker visas (Malaysia, Thailand, China…):", bullets(d.asian), link("Full refusal guide", "/blog/visa-rejection-reasons") + " · " + link("Refusal review", "/services/visa-refusal-review")].join("\n") + foot;
    if (intents.includes("price")) {
      const pick = ["malaysia", "thailand", "dubai-uae", "turkey", "azerbaijan", "united-kingdom", "united-states", "germany"].map((s) => d.countries.find((c) => c.s === s)).filter(Boolean) as GuideCountry[];
      return [`We publish **one price per country**. A few popular ones:`, bullets(pick.map((c) => `${c.n}: **${c.price.t}** (${c.price.note.toLowerCase()})`)), `Tell me the country for its full price and what's included.`, link("All prices", "/pricing")].join("\n");
    }
    if (intents.includes("hello") || !t.trim()) return `Assalam-o-Alaikum! Ask me about any country's **visa price, documents, process, processing time or refusal reasons**. For example: "Thailand visa documents" or "UK visa price".`;
    const pages = searchPages(t, d);
    if (pages.length) return [`Here's what I found on our site:`, bullets(pages.map((p) => `${link(p.t, p.h)}: ${p.d}`)), `Or ask about a country, e.g. "Japan visa documents".`].join("\n") + foot;
    return `I couldn't find that on our site. Try asking with a country name, e.g. **"Malaysia visa price"** or **"Germany visa documents"**.` + foot;
  }

  const parts = cs.map((c) => {
    const out: string[] = [];
    if (c.adv) out.push(`**Travel advisory for ${c.n}:** ${c.adv}. We don't arrange leisure travel there right now.`);
    const want = intents.filter((i) => !["hello", "work"].includes(i));
    if (want.includes("price")) out.push(priceAns(c));
    if (want.includes("docs")) out.push(docsAns(c));
    if (want.includes("process")) out.push(processAns(c));
    else if (want.includes("time")) out.push(timeAns(c));
    if (want.includes("stay") && !want.includes("process")) out.push(stayAns(c));
    if (want.includes("bank")) out.push(bankAns(c));
    if (want.includes("interview") && !want.includes("process")) out.push(ivAns(c));
    if (want.includes("refusal")) out.push(refusalAns(c));
    if (want.includes("tip")) out.push(`**Tip for ${c.n}:** ${c.tip}`);
    if (want.includes("contact")) out.push(contactAns(d));
    if (!out.length || (out.length === 1 && c.adv)) out.push(overview(c));
    out.push(link(`${c.n} visa page`, c.h) + (c.req && want.includes("docs") ? " · " + link(`${c.n} requirements`, c.req) : ""));
    return out.join("\n\n");
  });
  return parts.join("\n\n---\n\n") + foot;
}
