// Title and description conventions (on-page SEO rules):
//  - Title: "<Main keyword> | 2026-27" first, extra detail only if it still fits (~62 chars).
//  - Description: 150–160 characters, keyword early, ends with a call to action.

export const SEO_YEAR = "2026-27";
const MAX_TITLE = 62;
const BRAND = "VisaConsultancy.pk";
const CTA = " Free advice on WhatsApp.";

const stripYear = (t: string) =>
  t.replace(/\s*\|\s*VisaConsultancy\.pk/gi, "")
    .replace(/\s*\((?:in )?2026\)/gi, "")
    .replace(/\s+in 2026\b/gi, "")
    .replace(/\s+2026\b/g, "")
    .replace(/\b2026\s+/g, "")
    .replace(/\s{2,}/g, " ")
    .trim();

/** "Schengen Visa from Pakistan 2026 — Fee €90, Documents" -> "Schengen Visa from Pakistan | 2026-27 | <first extra that fits>". */
export function seoTitle(raw: string, ...fallbacks: string[]): string {
  const clean = stripYear(raw).replace(/\s*\([^)]*\)/g, "");
  const [main, ...rest] = clean.split(/\s+[—–]\s+|\?\s+/);
  const base = `${main.trim().replace(/\?$/, "")} | ${SEO_YEAR}`;
  const tails = [rest.join(" — ").trim(), ...fallbacks].filter(Boolean);
  const fit = tails.find((t) => base.length + 3 + t.length <= MAX_TITLE);
  return fit ? `${base} | ${fit}` : base;
}

const DANGLING = /\s+(and|or|to|how|the|a|an|of|with|for|which|in|on|what|your|from|by)$/i;

/** Fit a description into ~150–160 chars, ending on a whole sentence or clause, then the CTA. */
export function seoDescription(raw: string): string {
  const room = 160 - CTA.length;
  let d = raw.replace(/\s+/g, " ").trim();
  if (d.length > room) {
    const cut = d.slice(0, room + 1);
    const lastStop = cut.lastIndexOf(". ");
    if (lastStop >= 95) d = cut.slice(0, lastStop + 1);
    else {
      d = cut.slice(0, cut.lastIndexOf(" "));
      // drop the unfinished last clause after a comma, or trailing filler words
      const comma = d.lastIndexOf(", ");
      if (comma >= 95) d = d.slice(0, comma);
      while (DANGLING.test(d)) d = d.replace(DANGLING, "");
      d = d.replace(/[,;:—–-]+$/, "").trim();
    }
  }
  if (!/[.!?]$/.test(d)) d += ".";
  return d + CTA;
}

/** Default social share image (public/og-default.png, 1200×630). */
export const OG_IMAGE = { url: "/og-default.png", width: 1200, height: 630, alt: "Visa Consultancy: visit visa consultants in Islamabad, Pakistan" };
/** Full Open Graph block for a page (Next replaces, not merges, the layout's openGraph, so every field is set here). */
export const ogFor = (path: string, title?: string, description?: string) => ({
  siteName: "Visa Consultancy", type: "website" as const, locale: "en_PK", url: path,
  ...(title ? { title } : {}), ...(description ? { description } : {}),
  images: [OG_IMAGE],
});
export const twFor = (title?: string, description?: string) => ({
  card: "summary_large_image" as const, ...(title ? { title } : {}), ...(description ? { description } : {}), images: [OG_IMAGE.url],
});

/** "<Main keyword> | Visa Consultancy | 2026-27": the branded pattern for the per-country
 *  consultant and requirements pages. Takes the first candidate that fits; shorter
 *  candidates (short country name, fewer words) come later in the list. */
const MAX_BRANDED = 70;
export function brandedTitle(...candidates: string[]): string {
  for (const m of candidates) {
    const t = `${m} | Visa Consultancy | ${SEO_YEAR}`;
    if (t.length <= MAX_BRANDED) return t;
  }
  return `${candidates[candidates.length - 1]} | ${SEO_YEAR}`;
}
