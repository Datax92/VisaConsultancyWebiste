import { COUNTRIES, ROUTE_LABEL, feeText, feePKR } from "./countries";
import { countryHref } from "./routes";
import { PACKAGES } from "./site";
import { pkgFor } from "./prices";
import type { LiteCountry } from "@/components/tools";

export const liteCountries = (): LiteCountry[] =>
  [...COUNTRIES].sort((a, b) => a.name.localeCompare(b.name)).map((c) => ({
    slug: c.slug, name: c.name, code: c.code, href: countryHref(c), region: c.region, route: c.route, routeLabel: ROUTE_LABEL[c.route],
    fee: feeText(c.fee), feePKR: feePKR(c.fee), processing: c.processing, stay: c.stay, applyAt: c.applyAt, portal: c.portal, tier: c.tier,
    advisory: !!c.advisory, verify: !!c.verify,
    price: (({ basic, standard, premium }) => ({ basic, standard, premium }))(pkgFor(c)),
  }));

export const packagePrices = () => PACKAGES as unknown as Record<string, { basic: number; standard: number; premium: number; label: string }>;

/** Lite list plus each country's own extra documents, for the checklist builder. */
export const docsCountries = () => {
  const extra = new Map(COUNTRIES.map((c) => [c.slug, c.extraDocs ?? []]));
  return liteCountries().map((c) => ({ ...c, extraDocs: extra.get(c.slug) ?? [] }));
};
