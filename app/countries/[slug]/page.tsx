import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { COUNTRIES, pageSlug, feeText, ROUTE_SHORT, shortStay } from "@/lib/countries";
import { SEO_YEAR, seoDescription, ogFor, twFor } from "@/lib/seo";
import { countryFaqs } from "@/lib/faqs";
import { SITE } from "@/lib/site";
import { countryHref } from "@/lib/routes";
import { CountryPage } from "@/components/CountryPage";
import { hasRequirementsPage } from "@/lib/requirements";

export const dynamicParams = false;
export const generateStaticParams = () => COUNTRIES.map((c) => ({ slug: pageSlug(c) }));
const countryFor = (slug: string) => COUNTRIES.find((c) => pageSlug(c) === slug);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = countryFor((await params).slug);
  if (!c) return {};
  const schengen = c.region === "schengen";
  const long = `${c.name} Visit Visa from Pakistan | ${SEO_YEAR}`.length > 62;
  const SHORT: Record<string, string> = { "united-kingdom": "UK", "united-states": "USA", "dubai-uae": "Dubai (UAE)" };
  const nm = SHORT[c.slug] ?? c.name;
  const base = c.advisory || long ? `${nm} Visa from Pakistan | ${SEO_YEAR}` : `${nm} Visit Visa from Pakistan | ${SEO_YEAR}`;
  // keyword first, then the most useful extra that still fits ~62 chars
  // The checklist has its own /requirements page for focus countries, so this one targets fee and process.
  const req = hasRequirementsPage(c);
  // Google suggestions for Pakistan (Dec 2026): "price" beats "fee" everywhere; "ratio" is a top query for Schengen states.
  const extras = c.advisory ? ["Travel Advisory", "Advisory"] : req ? (schengen ? ["Price, Ratio & How to Apply", "Price & Visa Ratio", "Price & Ratio", "Price & Process", "Price"] : ["Price & How to Apply", "Price & Process", "Price"]) : schengen ? ["Price & Requirements", "Requirements", "Price"] : ["Price & Requirements", "Requirements", "Price"];
  const fit = extras.find((e) => base.length + 3 + e.length <= 62);
  const title = fit ? `${base} | ${fit}` : base;
  const description = seoDescription(schengen && !c.advisory
    ? `${c.name} visit visa from Pakistan ${SEO_YEAR}: ${req ? "price, visa ratio and how to apply" : "price, requirements & application"}, fee EUR 90 (children EUR 45), ${c.processing.split(/[(;]/)[0].trim().toLowerCase()} processing, documents.`
    : c.advisory
    ? `${c.name} visa from Pakistan ${SEO_YEAR}: current travel advisory for Pakistani passport holders, entry situation and what to do instead.`
    : `${c.name} visit visa price for Pakistanis ${SEO_YEAR}: ${ROUTE_SHORT[c.route]}, official fee ${feeText(c.fee)}, ${c.processing.split(/[(;]/)[0].trim().toLowerCase()} processing, stay ${shortStay(c.stay).toLowerCase()}. ${req ? "How to apply, step by step." : "Documents checklist and FAQs."}`);
  const path = countryHref(c);
  return { title, description, alternates: { canonical: path }, openGraph: ogFor(path, title, description), twitter: twFor(title, description) };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const c = countryFor((await params).slug);
  if (!c) notFound();
  return <CountryPage c={c} />;
}
