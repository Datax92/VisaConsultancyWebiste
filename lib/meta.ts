import type { Metadata } from "next";
import type { Article, Kind } from "./pages";
import { ARTICLES } from "./pages";
import { articleHref } from "./routes";
import { SITE } from "./site";
import { seoTitle, seoDescription, ogFor, twFor } from "./seo";

/** English articles that also have an Urdu version (hreflang pairs). */
export const URDU_VERSIONS: Record<string, string> = { "visa-rejection-reasons": "/ur/visa-rejection-reasons" };

export const articlesOf = (...kinds: Kind[]) => ARTICLES.filter((a) => kinds.includes(a.kind));

export function articleMeta(a: Article | undefined): Metadata {
  if (!a) return {};
  const path = articleHref(a);
  const KIND_TAIL: Record<Kind, string> = { hub: "Full Guide", service: "Our Service", guide: "Step-by-Step Guide", city: "Fees & Contact" };
  const title = seoTitle(a.title, KIND_TAIL[a.kind], "VisaConsultancy.pk");
  const description = seoDescription(a.description);
  const ur = URDU_VERSIONS[a.slug];
  const alternates = ur ? { canonical: path, languages: { "en-PK": path, "ur-PK": ur, "x-default": path } } : { canonical: path };
  return { title, description, alternates, openGraph: ogFor(path, title, description), twitter: twFor(title, description) };
}
