// /llms.txt: a plain-text map of the site for AI assistants (llmstxt.org format).
import { COUNTRIES, ROUTE_LABEL, feeText } from "@/lib/countries";
import { ARTICLES } from "@/lib/pages";
import { countryHref, articleHref } from "@/lib/routes";
import { TOOLS } from "@/lib/tools";
import { SITE, DROPBOX } from "@/lib/site";
import { priceFor, priceText, includesOfficial } from "@/lib/prices";

import { B2B_CITIES, SINCE } from "@/lib/b2b";
import { REQUIREMENT_COUNTRIES, requirementsHref, plainName } from "@/lib/requirements";

export const dynamic = "force-static";

export function GET() {
  const u = (p: string) => `${SITE.url}${p}`;
  const popular = COUNTRIES.filter((c) => c.popular && !c.advisory);
  const lines = [
    `# ${SITE.name} (www.visaconsultancy.pk)`,
    "",
    `> Visit-visa consultancy for Pakistani passport holders, based in Blue Area, Islamabad. Country-by-country visa requirements, official fees in PKR, processing times, document checklists and fixed, published service prices for ${COUNTRIES.length} destinations. Official fees last checked ${SITE.feesCheckedOn}.`,
    "",
    "Key facts:",
    `- Office: ${SITE.address.street}, ${SITE.address.city} ${SITE.address.postal}, Pakistan. Hours: ${SITE.hours}.`,
    `- Google Business Profile: ${SITE.gbp.name} (${SITE.gbp.url}). Office map and directions: ${u("/visit-us")}.`,
    `- Phone: ${SITE.phone}. WhatsApp: ${SITE.whatsapp}. Email: ${SITE.email}.`,
    `- Services: tourist, family-visit and short business visas only. No work permits or study visas.`,
    `- Authorised drop box via ${DROPBOX.company} for ${DROPBOX.countries.map((c) => c[0].toUpperCase() + c.slice(1)).join(", ")}.`,
    "- Prices: one fixed price per country, no packages. For most visa countries the price includes the embassy fee; for Schengen, UK, USA, Canada, Australia and New Zealand files the embassy fee is paid separately.",
    "",
    "## Most requested visas",
    ...popular.map((c) => `- [${c.name} visa from Pakistan](${u(countryHref(c))}): ${ROUTE_LABEL[c.route]}; official fee ${feeText(c.fee)}; processing ${c.processing}; our price ${priceText(priceFor(c))}${includesOfficial(priceFor(c)) ? " (embassy fee included)" : ""}`),
    "",
    "## Visa requirements (document checklists) by country",
    `- [Visa requirements for Pakistanis by country](${u("/requirements")}): hub for ${REQUIREMENT_COUNTRIES.length} countries in Asia and Europe.`,
    ...REQUIREMENT_COUNTRIES.filter((c) => c.popular).map((c) => `- [${plainName(c)} visa requirements for Pakistanis](${u(requirementsHref(c))})`),
    "",
    "## Guides by region and visa type",
    ...ARTICLES.filter((a) => a.kind === "hub").map((a) => `- [${a.h1}](${u(articleHref(a))}): ${a.description}`),
    "",
    "## Services",
    ...ARTICLES.filter((a) => a.kind === "service").map((a) => `- [${a.h1}](${u(articleHref(a))}): ${a.description}`),
    "",
    "## B2B for travel agencies",
    `- [B2B visa services for travel agents in Pakistan](${u("/b2b")}): Islamabad embassy submissions, drop box, appointments and attestation for agencies; net rates on request; working since ${SINCE}.`,
    ...B2B_CITIES.map((c) => `- [Travel agents in ${c.name}, ${c.province}](${u(`/b2b/${c.slug}`)})`),
    "",
    "## Free tools",
    ...TOOLS.map((t) => `- [${t.name}](${u(t.href)}): ${t.blurb}`),
    "",
    "## Step-by-step guides",
    ...ARTICLES.filter((a) => a.kind === "guide").map((a) => `- [${a.h1}](${u(articleHref(a))}): ${a.description}`),
    "",
    "## Optional",
    `- [All ${COUNTRIES.length} countries](${u("/countries")}) · [Full country facts for AI](${u("/llms-full.txt")})`,
    `- [Pricing](${u("/pricing")})`,
    `- [About us](${u("/about")}) · [Editorial policy](${u("/editorial-policy")}) · [Sources](${u("/sources")}) · [Contact](${u("/contact")})`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
