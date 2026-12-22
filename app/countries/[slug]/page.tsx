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
  const SHORT: Record<string, string> = { "united-kingdom": "UK", "united-states": "USA" };
  const nm = SHORT[c.slug] ?? c.name;
  const base = c.advisory || schengen || long ? `${nm} Visa from Pakistan | ${SEO_YEAR}` : `${nm} Visit Visa from Pakistan | ${SEO_YEAR}`;
  // keyword first, then the most useful extra that still fits ~62 chars
  // The checklist has its own /requirements page for focus countries, so this one targets fee and process.
  const req = hasRequirementsPage(c);
  const extras = c.advisory ? ["Travel Advisory", "Advisory"] : req ? (schengen ? ["Price & How to Apply", "Price & Process", "Price"] : ["Fee & How to Apply", "Fee & Process", "Fee"]) : schengen ? ["Price & Requirements", "Requirements", "Price"] : ["Fee & Requirements", "Requirements", "Fee & Docs", "Fee"];
  const fit = extras.find((e) => base.length + 3 + e.length <= 62);
  const title = fit ? `${base} | ${fit}` : base;
  const description = seoDescription(schengen && !c.advisory
    ? `${c.name} visa for Pakistanis ${SEO_YEAR}: ${req ? "price and application" : "price, requirements & application"}, fee EUR 90 (children EUR 45), ${c.processing.split(/[(;]/)[0].trim().toLowerCase()} processing, documents.`
    : c.advisory
    ? `${c.name} visa from Pakistan ${SEO_YEAR}: current travel advisory for Pakistani passport holders, entry situation and what to do instead.`
    : `${c.name} visit visa for Pakistanis ${SEO_YEAR}: ${ROUTE_SHORT[c.route]}, official fee ${feeText(c.fee)}, ${c.processing.split(/[(;]/)[0].trim().toLowerCase()} processing, stay ${shortStay(c.stay).toLowerCase()}. ${req ? "How to apply, step by step." : "Documents checklist and FAQs."}`);
  const path = countryHref(c);
  return { title, description, alternates: { canonical: path }, openGraph: ogFor(path, title, description), twitter: twFor(title, description) };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const c = countryFor((await params).slug);
  if (!c) notFound();
  return <CountryPage c={c} />;
}
