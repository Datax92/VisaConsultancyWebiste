// Content quality gate for the built site (run after `next build`).
// Checks: word count, FAQ count, unique titles/descriptions, and body
// similarity to the closest other page (shingle overlap) — the
// programmatic-SEO thin-content gate.
import fs from "node:fs";
import path from "node:path";

const OUT = path.resolve(process.argv[2] ?? "out");
const walk = (d, p = "") => fs.readdirSync(path.join(d, p), { withFileTypes: true }).flatMap((e) => e.isDirectory() ? (e.name.startsWith("_") ? [] : walk(d, path.join(p, e.name))) : [path.join(p, e.name)]);
const files = walk(OUT).filter((f) => f.endsWith(".html") && !path.basename(f).startsWith("_") && f !== "404.html").map((f) => f.split(path.sep).join("/"));

const strip = (h) =>
  h
    .replace(/<header[\s\S]*?<\/header>/g, " ")
    .replace(/<footer[\s\S]*?<\/footer>/g, " ")
    .replace(/<div class="topbar"[\s\S]*?<\/div><\/div>/g, " ")
    .replace(/<aside[\s\S]*?<\/aside>/g, " ")
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .toLowerCase()
    .split(/[^a-z0-9€£₨]+/)
    .filter(Boolean);

const pages = files.map((f) => {
  const html = fs.readFileSync(path.join(OUT, f), "utf8");
  const words = strip(html);
  const sh = new Set();
  for (let i = 0; i + 5 <= words.length; i++) sh.add(words.slice(i, i + 5).join(" "));
  return {
    f,
    words: words.length,
    faqs: (html.match(/"@type":"Question"/g) || []).length,
    title: (html.match(/<title>([^<]*)<\/title>/) || [])[1] ?? "",
    desc: (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] ?? "",
    canonical: /rel="canonical"/.test(html),
    sh,
  };
});

// closest-neighbour similarity: share of this page's shingles found in the most similar other page
for (const p of pages) {
  let best = 0, who = "";
  for (const q of pages) {
    if (q === p) continue;
    let n = 0;
    for (const s of p.sh) if (q.sh.has(s)) n++;
    const r = p.sh.size ? n / p.sh.size : 0;
    if (r > best) { best = r; who = q.f; }
  }
  p.sim = best; p.simWith = who;
}

const dupe = (k) => { const m = {}; pages.forEach((p) => (m[p[k]] ??= []).push(p.f)); return Object.values(m).filter((v) => v.length > 1); };
const avg = (k) => Math.round(pages.reduce((a, p) => a + p[k], 0) / pages.length);

console.log(`Pages: ${pages.length}`);
console.log(`Avg words: ${avg("words")} · min ${Math.min(...pages.map((p) => p.words))}`);
console.log(`FAQs: min ${Math.min(...pages.map((p) => p.faqs))}, avg ${avg("faqs")}, max ${Math.max(...pages.map((p) => p.faqs))}`);
console.log(`Missing canonical: ${pages.filter((p) => !p.canonical).map((p) => p.f).join(", ") || "none"}`);
console.log(`Duplicate titles: ${dupe("title").length} · duplicate descriptions: ${dupe("desc").length}`);
const sims = pages.map((p) => p.sim).sort((a, b) => a - b);
console.log(`Similarity to closest page: median ${(sims[Math.floor(sims.length / 2)] * 100).toFixed(0)}%, max ${(sims.at(-1) * 100).toFixed(0)}%`);
const thin = pages.filter((p) => p.words < 300);
const low = pages.filter((p) => p.faqs < 20);
const hi = pages.filter((p) => p.sim > 0.7).sort((a, b) => b.sim - a.sim);
console.log(`< 300 words: ${thin.map((p) => p.f).join(", ") || "none"}`);
console.log(`< 20 FAQs: ${low.map((p) => `${p.f}(${p.faqs})`).join(", ") || "none"}`);
console.log(`> 70% similar to another page (${hi.length}):`);
hi.slice(0, 15).forEach((p) => console.log(`  ${(p.sim * 100).toFixed(0)}%  ${p.f}  ~ ${p.simWith}`));
