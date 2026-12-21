import { seoTitle, seoDescription, ogFor, twFor } from "@/lib/seo";
import Link from "next/link";
import { CorePage } from "@/components/CorePage";
import { pickBank } from "@/lib/faqs";
import { COUNTRIES } from "@/lib/countries";

export const metadata = { title: seoTitle("Sources — Official Portals Behind Our Visa Data | VisaConsultants.pk"), description: seoDescription("The official government portals, embassy pages and references used to build VisaConsultants.pk's country visa data for Pakistani passport holders."), alternates: { canonical: "/sources" },
  openGraph: ogFor("/sources"),
  twitter: twFor(), };

const MAJOR = [
  ["UK Visas and Immigration — visa fees", "https://www.gov.uk/government/publications/visa-regulations-revised-table"],
  ["US Department of State — visa fees", "https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/fees/fees-visa-services.html"],
  ["Immigration, Refugees and Citizenship Canada", "https://www.canada.ca/en/immigration-refugees-citizenship.html"],
  ["European Commission — Schengen visa policy", "https://home-affairs.ec.europa.eu/policies/schengen-borders-and-visa/visa-policy_en"],
  ["Australian Department of Home Affairs", "https://immi.homeaffairs.gov.au"],
  ["Immigration New Zealand", "https://www.immigration.govt.nz"],
  ["IATA Travel Centre (airline document checks)", "https://www.iatatravelcentre.com"],
  ["Ministry of Foreign Affairs, Pakistan", "https://mofa.gov.pk"],
];

export default function Page() {
  const portals = new Set(COUNTRIES.map((c) => new URL(c.portal).hostname));
  return (
    <CorePage crumb="Sources" eyebrow="Transparency" h1="Our sources" lead={`Our country data draws on ${portals.size} official websites. These are the main references; every country page also links its own official portal.`} faqs={pickBank(["documents", "general"], 20, "sources")}>
      <div className="block glass">
        <h2 className="mt0">Main references</h2>
        <ul>{MAJOR.map(([n, u]) => <li key={u}><a href={u} target="_blank" rel="noopener nofollow">{n}</a></li>)}</ul>
      </div>
      <div className="block glass">
        <h2 className="mt0">Country portals</h2>
        <p className="mb0">The full list of official eVisa, immigration and embassy portals, country by country, is on our <Link href="/official-links">official links page</Link>. How we use these sources is explained in our <Link href="/editorial-policy">editorial policy</Link>.</p>
      </div>
    </CorePage>
  );
}
