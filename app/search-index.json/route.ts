import { COUNTRIES, ROUTE_LABEL } from "@/lib/countries";
import { ARTICLES } from "@/lib/pages";
import { countryHref, articleHref } from "@/lib/routes";
import { TOOLS } from "@/lib/tools";
import { CONSULTANT_COUNTRIES, consultantHref } from "@/lib/consultants";
import { REQUIREMENT_COUNTRIES, requirementsHref, plainName } from "@/lib/requirements";

export const dynamic = "force-static";

const KIND: Record<string, string> = { hub: "Visa guide", service: "Service", guide: "Blog", city: "Location" };

export function GET() {
  const items = [
    ...COUNTRIES.map((c) => ({ t: c.region === "schengen" ? `${c.name} visa` : `${c.name} visit visa`, h: countryHref(c), g: c.popular ? "Popular" : "Country", f: c.code, s: ROUTE_LABEL[c.route] })),
    ...ARTICLES.map((a) => ({ t: a.h1, h: articleHref(a), g: KIND[a.kind], s: KIND[a.kind] })),
    ...REQUIREMENT_COUNTRIES.map((c) => ({ t: `${plainName(c)} visa requirements`, h: requirementsHref(c), g: "Requirements", f: c.code, s: "Requirements" })),
    ...CONSULTANT_COUNTRIES.map((c) => ({ t: `${plainName(c)} visa consultant in Pakistan`, h: consultantHref(c, "best"), g: "Consultant", f: c.code, s: "Consultant" })),
    ...CONSULTANT_COUNTRIES.map((c) => ({ t: `${c.name} visa consultant in Islamabad`, h: consultantHref(c, "local"), g: "Consultant", f: c.code, s: "Consultant" })),
    ...TOOLS.map((t) => ({ t: t.name, h: t.href, g: "Tool", s: "Tool" })),
    { t: "All countries", h: "/countries", g: "Page", s: "Directory" },
    { t: "Pricing", h: "/pricing", g: "Page", s: "Page" },
    { t: "Contact us", h: "/contact", g: "Page", s: "Page" },
  ];
  return Response.json(items);
}
