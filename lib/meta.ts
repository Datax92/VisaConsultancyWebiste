import type { Metadata } from "next";
import type { Article, Kind } from "./pages";
import { ARTICLES } from "./pages";
import { articleHref } from "./routes";
import { SITE } from "./site";
import { seoTitle, seoDescription, ogFor, twFor } from "./seo";

export const articlesOf = (...kinds: Kind[]) => ARTICLES.filter((a) => kinds.includes(a.kind));

export function articleMeta(a: Article | undefined): Metadata {
  if (!a) return {};
  const path = articleHref(a);
  const KIND_TAIL: Record<Kind, string> = { hub: "Full Guide", service: "Our Service", guide: "Step-by-Step Guide", city: "Fees & Contact", compare: "Compared" };
  const title = seoTitle(a.title, KIND_TAIL[a.kind], "VisaConsultants.pk");
  const description = seoDescription(a.description);
  return { title, description, alternates: { canonical: path }, openGraph: ogFor(path, title, description), twitter: twFor(title, description) };
}
