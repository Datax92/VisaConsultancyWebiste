import { notFound } from "next/navigation";
import { B2BPage } from "@/components/B2BPage";
import { B2B_CITIES, b2bCity, cityFaqs, SINCE } from "@/lib/b2b";
import { ogFor, twFor, seoDescription } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() { return B2B_CITIES.map((c) => ({ city: c.slug })); }

const meta = (slug: string) => {
  const c = b2bCity(slug)!;
  const title = `B2B Visa Services for Travel Agents in ${c.name} | 2026-27`;
  const description = seoDescription(`${c.name} travel agents: your Islamabad B2B visa partner since ${SINCE}. Embassy submissions, drop box for Malaysia, Thailand & Indonesia, attestation and file checks. Net agent rates.`);
  return { c, title, description, path: `/b2b/${c.slug}` };
};

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  if (!b2bCity(city)) return {};
  const { title, description, path } = meta(city);
  return { title, description, alternates: { canonical: path }, openGraph: ogFor(path, title, description), twitter: twFor(title, description) };
}

export default async function Page({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  if (!b2bCity(city)) notFound();
  const { c, title, description, path } = meta(city);
  return <B2BPage city={c} faqs={cityFaqs(c)} path={path} title={title} description={description} />;
}
