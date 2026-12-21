import { seoTitle, seoDescription, ogFor, twFor } from "@/lib/seo";
import { CorePage } from "@/components/CorePage";
import { ArticleIndex } from "@/components/ArticleIndex";
import { GUIDES } from "@/lib/pages";
import { pickBank } from "@/lib/faqs";

export const metadata = { title: seoTitle("Visa Knowledge Base for Pakistani Travellers — Guides & How-tos"), description: seoDescription("Practical visa guides for Pakistanis: bank statements, cover letters, refusals, interviews, arrival cards, DS-160, Schengen 90/180 and more."), alternates: { canonical: "/blog" },
  openGraph: ogFor("/blog"),
  twitter: twFor(), };

export default function Page() {
  return (
    <CorePage answer="These guides explain the documents that decide most visit-visa applications from Pakistan: bank statements, cover and sponsorship letters, travel history, NOCs for government employees, visa photos, interviews and the common reasons for refusal. Each guide gives exact formats, examples and the mistakes we see most often in real files." crumb="Blog" eyebrow="Knowledge base" h1="Visa knowledge base" lead="Plain-language guides to the paperwork that decides visa applications, written from files we handle every week." faqs={pickBank(["documents", "refusals"], 20, "blog-index")}>
      <ArticleIndex items={GUIDES} />
    </CorePage>
  );
}
