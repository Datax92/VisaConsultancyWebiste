import type { Metadata } from "next";
import { pkgFor, priceNote, type Pkg } from "@/lib/prices";
import { notFound } from "next/navigation";
import { CONSULTANT_COUNTRIES, localSlug, bestSlug, consultantFor, consultantHref } from "@/lib/consultants";
import { ConsultantPage, consultantTitles } from "@/components/ConsultantPage";
import { shortName } from "@/lib/requirements";
import { brandedTitle, seoDescription, SEO_YEAR, ogFor, twFor } from "@/lib/seo";
import { feeText } from "@/lib/countries";
import { PACKAGES, SITE, fmtPKR } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => CONSULTANT_COUNTRIES.flatMap((c) => [{ slug: localSlug(c) }, { slug: bestSlug(c) }]);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const hit = consultantFor((await params).slug);
  if (!hit) return {};
  const { c, kind } = hit;
  const n = c.name.replace(/ \(.*\)/, "");
  const sn = shortName(c);
  const where = kind === "local" ? "Islamabad" : "Pakistan";
  const title = brandedTitle(`${n} Visa Consultant in ${where}`, `${sn} Visa Consultant in ${where}`, `${sn} Visa Consultant ${where}`, `${sn} Visa Agent ${where}`);
  const description = seoDescription(kind === "local"
    ? `${n} visa consultant in Islamabad ${SEO_YEAR}: file preparation, appointments and bookings from Blue Area. Official fee ${feeText(c.fee)}, our fee from ${fmtPKR(pkgFor(c).basic)}.`
    : `${n} visa consultant in Pakistan ${SEO_YEAR}: how to choose the best one, 8 checks before you pay an agent, red flags, real costs (official fee ${feeText(c.fee)}) and questions to ask.`);
  const path = consultantHref(c, kind);
  return { title, description, alternates: { canonical: path }, openGraph: ogFor(path, title, description), twitter: twFor(title, description) };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const hit = consultantFor((await params).slug);
  if (!hit) notFound();
  return <ConsultantPage c={hit.c} kind={hit.kind} />;
}
