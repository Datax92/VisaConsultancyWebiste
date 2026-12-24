import { COUNTRIES, ROUTE_LABEL, feeText, feePKR } from "./countries";
import { countryHref } from "./routes";
import { priceFor, includesOfficial } from "./prices";
import type { LiteCountry } from "@/components/tools";

export const liteCountries = (): LiteCountry[] =>
  [...COUNTRIES].sort((a, b) => a.name.localeCompare(b.name)).map((c) => ({
    slug: c.slug, name: c.name, code: c.code, href: countryHref(c), region: c.region, route: c.route, routeLabel: ROUTE_LABEL[c.route],
    fee: feeText(c.fee), feePKR: feePKR(c.fee), processing: c.processing, stay: c.stay, applyAt: c.applyAt, portal: c.portal, tier: c.tier,
    advisory: !!c.advisory, verify: !!c.verify,
    price: (({ pkr, from }) => ({ pkr, from, allIn: includesOfficial(priceFor(c)) }))(priceFor(c)),
  }));

/** Lite list plus each country's own extra documents, for the checklist builder. */
export const docsCountries = () => {
  const extra = new Map(COUNTRIES.map((c) => [c.slug, c.extraDocs ?? []]));
  return liteCountries().map((c) => ({ ...c, extraDocs: extra.get(c.slug) ?? [] }));
};
