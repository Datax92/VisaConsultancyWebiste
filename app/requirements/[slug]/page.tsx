import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { REQUIREMENT_COUNTRIES, requirementsSlug, requirementsFor, requirementsHref, plainName, shortName, statementRule } from "@/lib/requirements";
import { RequirementsPage } from "@/components/RequirementsPage";
import { documents } from "@/components/CountryPage";
import { brandedTitle, seoDescription, SEO_YEAR, ogFor, twFor } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => REQUIREMENT_COUNTRIES.map((c) => ({ slug: requirementsSlug(c) }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = requirementsFor((await params).slug);
  if (!c) return {};
  const n = plainName(c);
  const sn = shortName(c);
  const title = brandedTitle(`${n} Visa Requirements for Pakistanis`, `${sn} Visa Requirements for Pakistanis`, `${sn} Visa Requirements from Pakistan`, `${sn} Visa Requirements Pakistan`, `${sn} Visa Requirements`);
  const description = seoDescription(`${n} visa requirements for Pakistanis ${SEO_YEAR}: ${documents(c).length} core documents, papers by applicant type, funds of ${c.funds.split(/ \(| with/)[0]}, bank statement and photo rules.`);
  const path = requirementsHref(c);
  return { title, description, alternates: { canonical: path }, openGraph: ogFor(path, title, description), twitter: twFor(title, description) };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const c = requirementsFor((await params).slug);
  if (!c) notFound();
  return <RequirementsPage c={c} />;
}
