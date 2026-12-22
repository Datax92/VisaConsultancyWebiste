import Link from "next/link";
import { CorePage } from "@/components/CorePage";
import { REQUIREMENT_COUNTRIES, requirementsHref, plainName } from "@/lib/requirements";
import { REGION_LABEL, Region, ROUTE_LABEL } from "@/lib/countries";
import { documents } from "@/components/CountryPage";
import { pickBank } from "@/lib/faqs";
import { flagUrl, JsonLd } from "@/components/ui";
import { brandedTitle, seoDescription, ogFor, twFor } from "@/lib/seo";
import { pageLd } from "@/lib/schema";

const title = brandedTitle("Visa Requirements for Pakistanis by Country", "Visa Requirements by Country");
const description = seoDescription(`Visa requirements for Pakistani passport holders, country by country: core documents, papers by applicant type, funds, bank statement and photo rules for ${REQUIREMENT_COUNTRIES.length} countries in Asia and Europe.`);

export const metadata = { title, description, alternates: { canonical: "/requirements" }, openGraph: ogFor("/requirements", title, description), twitter: twFor(title, description) };

const ORDER: Region[] = ["southeast-asia", "gulf", "east-asia", "middle-east", "south-asia", "central-asia", "schengen", "europe", "americas", "oceania", "africa"];

export default function Page() {
  const regions = ORDER.filter((r) => REQUIREMENT_COUNTRIES.some((c) => c.region === r));
  return (
    <CorePage
      crumb="Requirements"
      eyebrow={`${REQUIREMENT_COUNTRIES.length} countries · Asia & Europe`}
      h1="Visa requirements for Pakistanis by country"
      lead="One checklist page per country: the core documents everyone needs, the extra papers for your situation, and the funds, passport, photo and insurance rules each country applies to Pakistani passports."
      answer="Most countries ask Pakistani applicants for the same core: a passport valid 6 months (3 months after leaving for Schengen), photos, CNIC, bank statement, bookings and a polio certificate. What changes is the bank-statement period, whether you upload or submit in person, and the extra papers for employed, business, student and child applicants."
      faqs={pickBank(["documents", "money"], 20, "requirements-index")}
    >
      {regions.map((r) => (
        <div className="block glass" key={r}>
          <h2 className="mt0">{REGION_LABEL[r]} visa requirements</h2>
          <div className="tbl-wrap"><table className="tbl">
            <thead><tr><th>Country</th><th>Route</th><th>Core documents</th></tr></thead>
            <tbody>
              {REQUIREMENT_COUNTRIES.filter((c) => c.region === r).map((c) => (
                <tr key={c.slug}>
                  <td><img src={flagUrl(c.code, 40)} alt="" width={18} height={13} style={{ borderRadius: 2, marginRight: 8, verticalAlign: "middle" }} /><Link href={requirementsHref(c)}>{plainName(c)} visa requirements</Link></td>
                  <td>{ROUTE_LABEL[c.route]}</td>
                  <td>{documents(c).length}</td>
                </tr>
              ))}
            </tbody>
          </table></div>
        </div>
      ))}
      <JsonLd data={pageLd({ path: "/requirements", name: "Visa requirements for Pakistanis by country", description, type: "CollectionPage" })} />
    </CorePage>
  );
}
