import { seoTitle, seoDescription, ogFor, twFor } from "@/lib/seo";
import Link from "next/link";
import { CorePage } from "@/components/CorePage";
import { COUNTRIES, REGION_LABEL, Region } from "@/lib/countries";
import { countryHref } from "@/lib/routes";
import { pickBank, QA } from "@/lib/faqs";

export const metadata = {
  title: seoTitle("Official Embassy & eVisa Portals List for Pakistanis (Verified)"),
  description: seoDescription("Verified list of official government visa and eVisa portals for 190+ countries, plus Pakistani government links — avoid copycat visa websites that overcharge."),
  alternates: { canonical: "/official-links" },
  openGraph: ogFor("/official-links"),
  twitter: twFor(),
};

const PK = [
  ["Ministry of Foreign Affairs, Pakistan", "https://mofa.gov.pk", "Travel advisories, missions abroad, attestation"],
  ["NIMS polio vaccination certificate", "https://nims.nih.org.pk", "Required to leave Pakistan for many routes"],
  ["Directorate General of Immigration & Passports", "https://dgip.gov.pk", "Passport issuance and renewal"],
  ["NADRA", "https://www.nadra.gov.pk", "CNIC, FRC and B-Form"],
  ["Bureau of Emigration & Overseas Employment", "https://beoe.gov.pk", "Check licensed overseas employment promoters"],
  ["IATA Travel Centre", "https://www.iatatravelcentre.com", "The passport & visa database airlines check at boarding"],
];

const faqs: QA[] = [
  { q: "How do I spot a fake visa website?", a: "Official portals usually end in a government domain (.gov, .gov.xx, .gouv.xx) and charge only the published fee. Sites that add 'service charges' for an eVisa are usually agents, not the government." },
  { q: "Why do some countries link to IATA or MOFA instead of an embassy site?", a: "For less-travelled destinations we couldn't verify a stable official visa page, so we link the airline document database or Pakistan's foreign ministry and confirm the rules for you directly." },
  ...pickBank(["documents", "agency"], 20, "official-links"),
];

const fallback = (u: string) => /iatatravelcentre|mofa\.gov\.pk/.test(u);

export default function OfficialLinks() {
  const regions = Object.entries(REGION_LABEL) as [Region, string][];
  return (
    <CorePage crumb="Official links" parent={{ name: "Tools", href: "/tools" }} eyebrow="Verified portals" h1="Official embassy and eVisa portals" lead="The government websites we use ourselves, for every country on this site. Apply only on these: copycat sites charge extra for the same eVisa, and some take money without filing anything." faqs={faqs}>
      <div className="block glass">
        <h2 className="mt0">Pakistani government & travel references</h2>
        <ul>{PK.map(([n, u, d]) => <li key={u}><a href={u} target="_blank" rel="noopener nofollow">{n}</a> — {d}</li>)}</ul>
      </div>
      {regions.map(([r, label]) => {
        const list = COUNTRIES.filter((c) => c.region === r).sort((a, b) => a.name.localeCompare(b.name));
        if (!list.length) return null;
        return (
          <div className="block glass" key={r}>
            <h2 className="mt0">{label}</h2>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead><tr><th>Country</th><th>Official source</th><th>Our guide</th></tr></thead>
                <tbody>
                  {list.map((c) => (
                    <tr key={c.slug}>
                      <td>{c.name}</td>
                      <td>{fallback(c.portal) ? <span className="muted">Confirmed case by case · <a href={c.portal} target="_blank" rel="noopener nofollow">{new URL(c.portal).hostname}</a></span> : <a href={c.portal} target="_blank" rel="noopener nofollow">{new URL(c.portal).hostname}</a>}</td>
                      <td><Link href={countryHref(c)}>{c.name} visa guide</Link></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}
    </CorePage>
  );
}
