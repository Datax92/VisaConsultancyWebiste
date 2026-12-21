// Deeper checks: cannibalisation, heading hierarchy, repeated FAQs, schema completeness, page weight, 404, link format.
// Usage: node scripts/seo-deep.mjs out
import fs from "node:fs";
import path from "node:path";

const root = process.argv[2] || "out";
const files = [];
(function walk(d) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) { if (!f.startsWith("_next")) walk(p); }
    else if (f.endsWith(".html") && !/^(404|_not-found)\.html$/.test(f)) files.push(p);
  }
})(root);
const urlOf = (f) => "/" + path.relative(root, f).replace(/\\/g, "/").replace(/(^|\/)index\.html$/, "").replace(/\.html$/, "");
const dec = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"');
const strip = (s) => dec(s.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

const out = { headingSkips: [], dupH1: [], cannibal: [], faqRepeat: [], schema: [], weight: [], linkFormat: 0, jsPerPage: [] };
const h1s = new Map(), titleKw = new Map(), faqQs = new Map();
const chunkSize = (src) => { try { return fs.statSync(path.join(root, src.replace(/^\//, ""))).size; } catch { return 0; } };

for (const f of files) {
  const h = fs.readFileSync(f, "utf8");
  const url = urlOf(f) || "/";
  if (/noindex/.test((h.match(/<meta name="robots" content="([^"]*)"/) || [])[1] || "")) continue;
  // heading hierarchy inside main
  const main = (h.match(/<main[\s\S]*<\/main>/) || [h])[0];
  const levels = [...main.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
  for (let i = 1; i < levels.length; i++) if (levels[i] > levels[i - 1] + 1) { out.headingSkips.push(`${url}: h${levels[i - 1]}→h${levels[i]}`); break; }
  const h1 = strip((main.match(/<h1[\s\S]*?<\/h1>/) || [""])[0]).toLowerCase();
  (h1s.get(h1) || h1s.set(h1, []).get(h1)).push(url);
  // primary keyword = title before first "|"
  const title = dec((h.match(/<title>([^<]*)/) || [])[1] || "");
  const kw = title.split("|")[0].trim().toLowerCase().replace(/\b(the|a|an|for|from|in|of|and|&)\b/g, "").replace(/\s+/g, " ").trim();
  (titleKw.get(kw) || titleKw.set(kw, []).get(kw)).push(url);
  // FAQ questions
  for (const m of h.matchAll(/"@type":"Question","name":"([^"]*)"/g)) { const q = m[1].replace(/\b[A-Z][a-z]+( [A-Z][a-z]+)*\b/g, "X"); (faqQs.get(m[1]) || faqQs.set(m[1], []).get(m[1])).push(url); }
  // schema completeness
  for (const m of h.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    let j; try { j = JSON.parse(m[1]); } catch { continue; }
    const walk = (o) => {
      if (Array.isArray(o)) return o.forEach(walk);
      if (!o || typeof o !== "object") return;
      const t = [].concat(o["@type"] || []);
      if (t.includes("Offer") && (o.price === undefined || !o.priceCurrency)) out.schema.push(`${url}: Offer without price/priceCurrency`);
      if (t.includes("Service") && !o.provider) out.schema.push(`${url}: Service without provider`);
      if (t.includes("Article") && (!o.headline || !o.datePublished || !o.author)) out.schema.push(`${url}: Article missing headline/date/author`);
      if (t.includes("BreadcrumbList") && !(o.itemListElement || []).every((li) => li.item || li.position === o.itemListElement.length)) out.schema.push(`${url}: Breadcrumb item without URL`);
      Object.values(o).forEach(walk);
    };
    walk(j);
  }
  // weight
  const js = [...new Set([...h.matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]))];
  const jsBytes = js.reduce((s, src) => s + chunkSize(src), 0);
  out.weight.push([url, Math.round(h.length / 1024), Math.round(jsBytes / 1024)]);
  // link format (internal links ending in .html or with trailing slash = inconsistent)
  out.linkFormat += [...h.matchAll(/href="(\/[^"#?]*)"/g)].filter((m) => /\.html$|.\/$/.test(m[1])).length;
}
for (const [k, v] of h1s) if (v.length > 1) out.dupH1.push(`${v.length}× "${k.slice(0, 60)}": ${v.slice(0, 3).join(", ")}`);
for (const [k, v] of titleKw) if (v.length > 1) out.cannibal.push(`${v.length}× "${k}": ${v.join(", ")}`);
const rep = [...faqQs].filter(([, v]) => v.length >= 20).sort((a, b) => b[1].length - a[1].length);
out.faqRepeat = rep.slice(0, 15).map(([q, v]) => `${v.length} pages: ${q.slice(0, 90)}`);
out.faqRepeatCount = rep.length;
out.schema = [...new Set(out.schema)];
const w = out.weight.sort((a, b) => b[1] - a[1]);
out.weightSummary = { avgHtmlKB: Math.round(w.reduce((s, x) => s + x[1], 0) / w.length), maxHtml: w.slice(0, 5), avgJsKB: Math.round(w.reduce((s, x) => s + x[2], 0) / w.length) };
delete out.weight;
out.notFound = fs.existsSync(path.join(root, "404.html"));
out.headingSkipCount = out.headingSkips.length; out.headingSkips = out.headingSkips.slice(0, 10);
out.schemaCount = out.schema.length; out.schema = out.schema.slice(0, 12);
console.log(JSON.stringify(out, null, 1));
