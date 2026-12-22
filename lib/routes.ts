// One place that decides every URL on the site.
//   /countries/{country}-visit-visa-from-pakistan   country pages
//   /services/{slug}                                 services
//   /blog/{slug}                                     guides / knowledge base
//   /locations/{slug}                                city pages
//   /{slug}                                          hubs
import type { Country } from "./countries";
import { pageSlug } from "./countries";
import type { Kind } from "./pages";

export const countryHref = (c: Country) => `/countries/${pageSlug(c)}`;

const FOLDER: Record<Kind, string> = { hub: "", service: "/services", guide: "/blog", city: "/locations" };
export const articleHref = (a: { slug: string; kind: Kind }) => `${FOLDER[a.kind]}/${a.slug}`;
