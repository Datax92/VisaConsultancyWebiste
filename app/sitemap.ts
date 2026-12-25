import { B2B_CITIES } from "@/lib/b2b";
import type { MetadataRoute } from "next";
import { COUNTRIES } from "@/lib/countries";
import { countryHref, articleHref } from "@/lib/routes";
import { ARTICLES } from "@/lib/pages";
import { SITE } from "@/lib/site";
import { CONSULTANT_COUNTRIES, consultantHref } from "@/lib/consultants";
import { REQUIREMENT_COUNTRIES, requirementsHref } from "@/lib/requirements";
import { PAIR_CODES, pairHref } from "@/lib/currency";

export const dynamic = "force-static";

const CORE = ["", "countries", "pricing", "about", "contact", "faq", "our-websites", "services", "blog", "locations", "tools", "tools/visa-checker", "tools/profile-assessment", "tools/rejection-assessment", "tools/schengen-calculator", "tools/visa-cost-calculator", "tools/bank-balance-calculator", "tools/document-checklist", "tools/visa-timeline-planner", "tools/currency-converter", "passport-index", "official-links", "visa-trends-report", "editorial-policy", "sources", "consultants", "requirements", "visit-us", "b2b", "privacy-policy", "terms-and-conditions", "disclaimer", "ur/visa-rejection-reasons", "travel-guide"];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-19");
  return [
    ...CORE.map((p) => ({ url: `${SITE.url}/${p}`, lastModified, priority: p === "" ? 1 : 0.6 })),
    ...COUNTRIES.map((c) => ({ url: `${SITE.url}${countryHref(c)}`, lastModified, priority: c.popular ? 0.9 : 0.7 })),
    ...PAIR_CODES.map((c) => ({ url: `${SITE.url}${pairHref(c)}`, lastModified, priority: 0.5 })),
    ...REQUIREMENT_COUNTRIES.map((c) => ({ url: `${SITE.url}${requirementsHref(c)}`, lastModified, priority: 0.8 })),
    ...CONSULTANT_COUNTRIES.flatMap((c) => (["local", "best"] as const).map((k) => ({ url: `${SITE.url}${consultantHref(c, k)}`, lastModified, priority: 0.7 }))),
    ...B2B_CITIES.map((c) => ({ url: `${SITE.url}/b2b/${c.slug}`, lastModified, priority: 0.7 })),
    ...ARTICLES.map((a) => ({ url: `${SITE.url}${articleHref(a)}`, lastModified, priority: a.kind === "hub" ? 0.8 : 0.6 })),
  ];
}
