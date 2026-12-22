import Link from "next/link";
import { CorePage } from "@/components/CorePage";
import { CONSULTANT_COUNTRIES, consultantHref } from "@/lib/consultants";
import { REGION_LABEL, Region } from "@/lib/countries";
import { countryHref } from "@/lib/routes";
import { hasRequirementsPage, requirementsHref } from "@/lib/requirements";
import { pickBank } from "@/lib/faqs";
import { flagUrl } from "@/components/ui";
import { seoTitle, seoDescription, ogFor, twFor } from "@/lib/seo";

export const metadata = {
  title: seoTitle("Visa Consultants by Country in Islamabad & Pakistan"),
  description: seoDescription("Country-specific visa consultants in Islamabad: Schengen, UK, USA, Canada, Gulf and Asia. Requirements, local consultant pages and guides to choosing the best agent."),
  alternates: { canonical: "/consultants" },
  openGraph: ogFor("/consultants"),
  twitter: twFor(),
};

export default function Page() {
  // Asia first, then Europe, then the UK/US/Canada-style long-haul destinations
  const ORDER: Region[] = ["southeast-asia", "east-asia", "south-asia", "central-asia", "middle-east", "gulf", "schengen", "europe", "americas", "oceania", "africa"];
  const regions = ORDER.filter((r) => CONSULTANT_COUNTRIES.some((c) => c.region === r));
  return (
    <CorePage answer="A good visa consultant shows the official fee and their own fee separately, puts the price in writing, never promises a guaranteed visa and never asks you to submit fake bank statements or bookings. Each country below has a page about our Islamabad service and an honest checklist for choosing any consultant in Pakistan." crumb="Consultants" eyebrow={`${CONSULTANT_COUNTRIES.length} destinations`} h1="Visa consultants by country" lead="For each destination: the requirements page, our Islamabad consultant page, and an honest guide to choosing a visa consultant in Pakistan." faqs={pickBank(["agency", "general"], 20, "consultants-index")}>
      {regions.map((r) => (
        <div className="block glass" key={r}>
          <h2 className="mt0">{REGION_LABEL[r]}</h2>
          <div className="tbl-wrap"><table className="tbl">
            <thead><tr><th>Country</th><th>Requirements</th><th>Consultant in Islamabad</th><th>Consultant in Pakistan</th></tr></thead>
            <tbody>
              {CONSULTANT_COUNTRIES.filter((c) => c.region === r).map((c) => (
                <tr key={c.slug}>
                  <td><img src={flagUrl(c.code, 40)} alt="" width={18} height={13} style={{ borderRadius: 2, marginRight: 8, verticalAlign: "middle" }} />{c.name}</td>
                  <td>{hasRequirementsPage(c) ? <Link href={requirementsHref(c)}>Requirements</Link> : <Link href={countryHref(c)}>Visa guide</Link>}</td>
                  <td><Link href={consultantHref(c, "local")}>{c.name.replace(/ \(.*\)/, "")} consultant</Link></td>
                  <td><Link href={consultantHref(c, "best")}>How to choose</Link></td>
                </tr>
              ))}
            </tbody>
          </table></div>
        </div>
      ))}
    </CorePage>
  );
}
