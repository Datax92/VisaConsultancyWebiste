import { seoTitle, seoDescription, ogFor, twFor } from "@/lib/seo";
import { COUNTRIES, pageSlug, REGION_LABEL, ROUTE_LABEL, feeText } from "@/lib/countries";
import { countryHref, articleHref } from "@/lib/routes";
import { hubFaqs, pickBank } from "@/lib/faqs";
import { CorePage } from "@/components/CorePage";
import { CountryExplorer } from "@/components/client";

export const metadata = {
  title: `All ${COUNTRIES.length} Countries: Visa Requirements for Pakistanis | 2026-27`,
  description: seoDescription(`Search ${COUNTRIES.length} visit-visa guides for Pakistani citizens: route, official fee, processing time and stay for every country, with eVisa and arrival-visa filters.`),
  alternates: { canonical: "/countries" },
  openGraph: ogFor("/countries"),
  twitter: twFor(),
};

export default function Countries() {
  const items = COUNTRIES.map((c) => ({ slug: c.slug, href: countryHref(c), name: c.name, code: c.code, region: c.region, route: c.route, routeLabel: ROUTE_LABEL[c.route], fee: feeText(c.fee), processing: c.processing.split("(")[0].split("·")[0] }));
  const faqs = hubFaqs(COUNTRIES.filter((c) => c.popular), pickBank(["general", "documents"], 10, "countries"));
  return (
    <CorePage answer={`Pakistani passport holders can visit some countries visa-free or with a visa on arrival (Maldives, Nepal, Qatar), many with an online eVisa (Malaysia, Turkey, Azerbaijan, Sri Lanka), and the rest with an embassy or visa-centre sticker visa (Schengen, UK, USA, Canada). Each of the ${COUNTRIES.length} country guides lists the fee, documents and processing time.`} crumb="Countries" eyebrow={`${COUNTRIES.length} destinations`} h1="Visit visa guides for every destination" lead="Filter by region or by online/arrival visas, then open any country for its fee, documents, process and 20+ FAQs." faqs={faqs} aside={false}>
      <CountryExplorer items={items} regions={Object.entries(REGION_LABEL)} />
    </CorePage>
  );
}
