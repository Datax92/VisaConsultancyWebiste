// Data for the "Travel Guide" assistant (/travel-guide and the floating chat).
// No AI service: this file is turned into /travel-guide.json at build time, and the browser
// answers questions from it (components/TravelGuide.tsx). Everything comes from the site's own data.
import { COUNTRIES, feeText, ROUTE_LABEL, type Country } from "./countries";
import { priceFor, priceText, priceKind, priceNote, INCLUDES } from "./prices";
import { ARTICLES } from "./pages";
import { articleHref, countryHref } from "./routes";
import { SITE, isDropbox, DROPBOX, fmtPKR } from "./site";
import { groundFor, isStrict, isAsian, STRICT_REASONS, ASIAN_REASONS } from "./refusals";
import { hasRequirementsPage, requirementsHref } from "./requirements";
import { documents } from "@/components/CountryPage";

// Extra names people type for a country (English spellings, Roman Urdu, Urdu).
const ALIASES: Record<string, string[]> = {
  "united-states": ["usa", "u.s.a", "america", "amrika", "amreeka", "امریکہ"], "united-kingdom": ["uk", "england", "britain", "london", "برطانیہ", "انگلینڈ"],
  "dubai-uae": ["dubai", "uae", "emirates", "abu dhabi", "دبئی", "امارات"], "saudi-arabia": ["saudi", "ksa", "سعودی"], turkey: ["turkiye", "türkiye", "ترکی"],
  canada: ["کینیڈا"], australia: ["آسٹریلیا"], "new-zealand": ["nz", "نیوزی لینڈ"], malaysia: ["ملائیشیا", "malaysian"], thailand: ["تھائی لینڈ", "تھائی", "thai"],
  china: ["چین"], japan: ["جاپان"], "south-korea": ["korea", "کوریا"], germany: ["جرمنی"], italy: ["اٹلی"], france: ["فرانس"], spain: ["سپین", "اسپین"],
  azerbaijan: ["baku", "آذربائیجان"], "sri-lanka": ["سری لنکا"], singapore: ["سنگاپور"], indonesia: ["bali", "انڈونیشیا"], vietnam: ["ویتنام"],
  qatar: ["قطر"], oman: ["عمان"], egypt: ["مصر"], "hong-kong": ["ہانگ کانگ"], nepal: ["نیپال"], maldives: ["مالدیپ"], switzerland: ["سوئٹزرلینڈ"],
  netherlands: ["holland", "ہالینڈ"], ireland: ["آئرلینڈ"], uzbekistan: ["ازبکستان"], greece: ["یونان"], portugal: ["پرتگال"],
};

export type GuideCountry = {
  n: string; s: string; a: string[]; h: string; req?: string;
  route: string; fee: string; feeX?: string; proc: string; stay: string; at: string; portal: string;
  price: { t: string; kind: string; note: string; inc: string[]; opts: string[] };
  docs: string[]; biz: string[]; job: string[]; notes: string[];
  funds: string; iv: boolean; bio: boolean; tip: string; dz: boolean; adv?: string; sc?: string; sch: boolean;
  g?: { letter: string; means: string; fix: string; anchor: string };
  rs: string[];
};
export type GuideData = {
  site: { name: string; wa: string; waHref: string; phone: string; mobile: string; email: string; address: string; hours: string; checked: string; dropbox: string };
  countries: GuideCountry[];
  pages: { t: string; h: string; k: string; d: string }[];
  strict: string[]; asian: string[];
};

function country(c: Country): GuideCountry {
  const p = priceFor(c);
  const g = groundFor(c);
  return {
    n: c.name.replace(/ \(.*\)/, ""), s: c.slug, h: countryHref(c),
    a: [...new Set([c.name.replace(/ \(.*\)/, ""), c.name.replace(/.*\((.*)\)/, "$1"), c.slug.replace(/-/g, " "), ...(ALIASES[c.slug] ?? [])].map((x) => x.toLowerCase()))],
    req: hasRequirementsPage(c) ? requirementsHref(c) : undefined,
    route: ROUTE_LABEL[c.route], fee: feeText(c.fee), feeX: c.feeExtra, proc: c.processing, stay: c.stay, at: c.applyAt, portal: c.portal,
    price: {
      t: priceText(p), kind: priceKind(p), note: priceNote(p), inc: INCLUDES[p.kind],
      opts: (p.options ?? []).map((o) => `${o.name}: ${[o.pkr ? fmtPKR(o.pkr) : "", o.usd ? `USD ${o.usd}` : ""].filter(Boolean).join(" + ")}${o.note ? ` (${o.note})` : ""}`),
    },
    docs: p.detail?.docs?.length ? p.detail.docs : documents(c), biz: p.detail?.business ?? [], job: p.detail?.job ?? [], notes: p.detail?.notes ?? [],
    funds: c.funds, iv: c.interview, bio: c.biometrics, tip: c.tip, dz: isDropbox(c.slug), adv: c.advisory, sc: c.shortcut, sch: c.region === "schengen",
    g: g ? { letter: g.letter, means: g.means, fix: g.fix, anchor: g.anchor } : undefined,
    rs: isStrict(c) ? STRICT_REASONS : isAsian(c) ? ASIAN_REASONS : [],
  };
}

export function guideData(): GuideData {
  return {
    site: {
      name: SITE.name, wa: SITE.whatsapp, waHref: SITE.whatsappHref, phone: SITE.phone, mobile: SITE.mobile, email: SITE.email,
      address: `${SITE.address.street}, ${SITE.address.city}`, hours: SITE.hours, checked: SITE.feesCheckedOn,
      dropbox: `${DROPBOX.company} is an authorised visa drop box for ${DROPBOX.countries.map((s) => DROPBOX.names[s]).join(", ")}`,
    },
    countries: COUNTRIES.map(country),
    pages: [
      ...ARTICLES.map((a) => ({ t: a.h1, h: articleHref(a), k: `${a.title} ${a.slug.replace(/-/g, " ")} ${a.eyebrow}`.toLowerCase(), d: a.lead })),
      { t: "Our prices for every country", h: "/pricing", k: "price prices pricing fee fees cost charges rates", d: "One published price per country." },
      { t: "Contact and office", h: "/contact", k: "contact office address phone whatsapp email location", d: SITE.hours },
    ],
    strict: STRICT_REASONS, asian: ASIAN_REASONS,
  };
}
