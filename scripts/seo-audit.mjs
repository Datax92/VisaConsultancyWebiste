// Full SEO / AEO / GEO signal crawl of the static export.
// Usage: node scripts/seo-audit.mjs out [report.json]
import fs from "node:fs";
import path from "node:path";

const root = process.argv[2] || "out";
const outFile = process.argv[3];
const SITE = "https://www.visaconsultancy.pk";

const files = [];
(function walk(d) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) { if (!f.startsWith("_next")) walk(p); }
    else if (f.endsWith(".html") && !/^(404|_not-found)\.html$/.test(f)) files.push(p);
  }
})(root);

const urlOf = (f) => "/" + path.relative(root, f).replace(/\\/g, "/").replace(/(^|\/)index\.html$/, "").replace(/\.html$/, "").replace(/\/$/, "");
const existing = new Set(files.map(urlOf));
const dec = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const strip = (s) => dec(s.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const meta = (h, attr, name) => { const m = h.match(new RegExp(`<meta[^>]*${attr}="${name}"[^>]*content="([^"]*)"`)) || h.match(new RegExp(`<meta[^>]*content="([^"]*)"[^>]*${attr}="${name}"`)); return m ? dec(m[1]) : null; };

const pages = [];
const issues = {};
const add = (k, url, extra = "") => ((issues[k] ||= []).push(extra ? `${url} (${extra})` : url));
const titles = new Map(), descs = new Map();
const schemaTypes = {};
const inbound = {};

for (const f of files) {
  const h = fs.readFileSync(f, "utf8");
  const url = urlOf(f) || "/";
  const title = dec((h.match(/<title>([^<]*)<\/title>/) || [])[1] || "");
  const desc = meta(h, "name", "description");
  const robots = meta(h, "name", "robots");
  const canon = (h.match(/<link rel="canonical" href="([^"]*)"/) || [])[1];
  const h1s = [...h.matchAll(/<h1[\s>][\s\S]*?<\/h1>/g)].map((m) => strip(m[0]));
  const h2s = [...h.matchAll(/<h2[\s>][\s\S]*?<\/h2>/g)].map((m) => strip(m[0]));
  const h3s = [...h.matchAll(/<h3[\s>][\s\S]*?<\/h3>/g)].map((m) => strip(m[0]));
  const main = (h.match(/<main[\s\S]*<\/main>/) || [h])[0];
  const words = strip(main).split(" ").filter(Boolean).length;
  const imgs = [...h.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
  const noAlt = imgs.filter((i) => !/\balt="/.test(i)).length;
  const lazyMissing = imgs.filter((i) => !/loading="lazy"|fetchpriority/i.test(i)).length;
  const imgNoDims = imgs.filter((i) => !/\bwidth=/.test(i) || !/\bheight=/.test(i)).length;
  const ld = [...h.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const types = [];
  let ldErr = 0;
  const walkLd = (o) => { if (Array.isArray(o)) return o.forEach(walkLd); if (o && typeof o === "object") { if (o["@type"]) [].concat(o["@type"]).forEach((t) => types.push(t)); Object.values(o).forEach(walkLd); } };
  for (const s of ld) { try { walkLd(JSON.parse(s)); } catch { ldErr++; } }
  types.forEach((t) => (schemaTypes[t] = (schemaTypes[t] || 0) + 1));
  const faqQ = (h.match(/"@type":"Question"/g) || []).length;
  const qHeads = [...h2s, ...h3s].filter((t) => /\?$|^(how|what|why|when|where|who|which|can|do|does|is|are|should)\b/i.test(t)).length;
  const lists = (main.match(/<(ol|ul)\b/g) || []).length;
  const tables = (main.match(/<table\b/g) || []).length;
  const og = { t: meta(h, "property", "og:title"), d: meta(h, "property", "og:description"), i: meta(h, "property", "og:image"), url: meta(h, "property", "og:url") };
  const tw = meta(h, "name", "twitter:card");
  const lang = (h.match(/<html[^>]*lang="([^"]*)"/) || [])[1];
  const viewport = /name="viewport"/.test(h);
  const dated = /dateModified|datePublished|Updated|updated|Checked|checked on|December 2026/i.test(strip(main));
  const speakable = /SpeakableSpecification|"speakable"/.test(h);
  // first paragraph after H1 (answer-first check)
  const afterH1 = h.split(/<\/h1>/)[1] || "";
  const qa = h.match(/class="quick-answer"[\s\S]*?<p[^>]*>([\s\S]*?)<\/p>/);
  const firstP = strip(qa ? qa[1] : (afterH1.match(/<p\b[\s\S]*?<\/p>/) || [""])[0]);
  // internal links
  const links = [...h.matchAll(/<a\b[^>]*href="([^"#?]*)[^"]*"[^>]*>([\s\S]*?)<\/a>/g)];
  let broken = 0, generic = 0;
  for (const [, href, txt] of links) {
    if (!href.startsWith("/") || href.startsWith("//")) continue;
    const t = href.replace(/\/$/, "").replace(/\.html$/, "") || "/";
    if (/\.(png|svg|jpg|xml|txt|ico|json)$/.test(t)) continue;
    if (!existing.has(t)) { broken++; add("broken internal link", url, href); }
    else inbound[t] = (inbound[t] || 0) + 1;
    if (/^(click here|read more|here|more|learn more)$/i.test(strip(txt))) generic++;
  }

  const p = { url, title, tl: title.length, desc, dl: desc?.length ?? 0, h1: h1s.length, h1t: h1s[0] || "", h2: h2s.length, words, imgs: imgs.length, noAlt, ld: ld.length, ldErr, types: [...new Set(types)], faqQ, qHeads, lists, tables, robots, canon, og, tw, lang, viewport, dated, speakable, firstPWords: firstP.split(" ").filter(Boolean).length, generic, lazyMissing, imgNoDims };
  pages.push(p);

  const noindex = /noindex/.test(robots || "");
  if (!title) add("missing title", url);
  else if (title.length > 65) add("title > 65 chars", url, title.length);
  else if (title.length < 30) add("title < 30 chars", url, title.length);
  if (!desc) add("missing meta description", url);
  else if (desc.length > 165) add("description > 165", url, desc.length);
  else if (desc.length < 110) add("description < 110", url, desc.length);
  if (h1s.length !== 1) add("H1 count != 1", url, h1s.length);
  if (!canon) add("missing canonical", url);
  else if (canon !== SITE + (url === "/" ? "" : url) && canon !== SITE + url) add("canonical not self", url, canon);
  if (!og.t || !og.d) add("missing og:title/description", url);
  if (!og.i) add("missing og:image", url);
  if (!og.url) add("missing og:url", url);
  if (!tw) add("missing twitter:card", url);
  if (!lang) add("missing html lang", url);
  if (!viewport) add("missing viewport", url);
  if (noAlt) add("img without alt", url, noAlt);
  if (ldErr) add("invalid JSON-LD", url, ldErr);
  if (!ld.length) add("no JSON-LD", url);
  if (!noindex && !types.includes("BreadcrumbList") && url !== "/") add("no BreadcrumbList", url);
  if (!noindex && words < 300) add("thin (<300 words)", url, words);
  if (!speakable) add("no speakable", url);
  if (!dated) add("no visible date", url);
  if (generic) add("generic anchor text", url, generic);
  if (title) (titles.get(title) || titles.set(title, []).get(title)).push(url);
  if (desc) (descs.get(desc) || descs.set(desc, []).get(desc)).push(url);
}
for (const [t, us] of titles) if (us.length > 1) add("duplicate title", us.join(" | "), t);
for (const [d, us] of descs) if (us.length > 1) add("duplicate description", us.join(" | "), d.slice(0, 60));
const orphans = pages.filter((p) => p.url !== "/" && !inbound[p.url] && !/noindex/.test(p.robots || "")).map((p) => p.url);

// site files
const read = (f) => { try { return fs.readFileSync(path.join(root, f), "utf8"); } catch { return null; } };
const robotsTxt = read("robots.txt");
const sitemap = read("sitemap.xml");
const smUrls = sitemap ? [...sitemap.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1].replace(SITE, "") || "/") : [];
const indexable = pages.filter((p) => !/noindex/.test(p.robots || "")).map((p) => p.url);
const notInSitemap = indexable.filter((u) => !smUrls.includes(u));
const sitemapMissingPages = smUrls.filter((u) => !existing.has(u === "/" ? "/" : u) && u !== "/");
const llms = read("llms.txt");
const AI_BOTS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "Applebot-Extended", "CCBot", "Bingbot"];

const n = pages.length;
const avg = (k) => Math.round(pages.reduce((s, p) => s + p[k], 0) / n);
const pct = (f) => Math.round((pages.filter(f).length / n) * 100);
const summary = {
  pages: n,
  avgWords: avg("words"), avgTitle: avg("tl"), avgDesc: avg("dl"),
  pctFAQ: pct((p) => p.faqQ > 0), avgFAQ: avg("faqQ"), pctQuestionHeads: pct((p) => p.qHeads > 0),
  pctTables: pct((p) => p.tables > 0), pctLists: pct((p) => p.lists > 0), pctDated: pct((p) => p.dated),
  answerFirst: pct((p) => p.firstPWords >= 25 && p.firstPWords <= 70),
  schemaTypes, orphans: orphans.length, orphanSample: orphans.slice(0, 10),
  robotsTxt, llms: llms ? llms.slice(0, 300) : null,
  aiBotsMentioned: AI_BOTS.filter((b) => robotsTxt?.includes(b)),
  sitemapUrls: smUrls.length, notInSitemap: notInSitemap.slice(0, 20), notInSitemapCount: notInSitemap.length, sitemapDead: sitemapMissingPages.slice(0, 20),
  issues: Object.fromEntries(Object.entries(issues).map(([k, v]) => [k, { count: v.length, sample: v.slice(0, 6) }])),
};
console.log(JSON.stringify(summary, null, 1));
if (outFile) fs.writeFileSync(outFile, JSON.stringify({ summary, pages }, null, 1));
