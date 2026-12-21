import { seoTitle, seoDescription, ogFor, twFor } from "@/lib/seo";
import Link from "next/link";
import { countryHref, articleHref } from "@/lib/routes";
import { PACKAGES, PACKAGE_FEATURES, fmtPKR, SITE } from "@/lib/site";
import { COUNTRIES, pageSlug } from "@/lib/countries";
import { pickBank } from "@/lib/faqs";
import { CorePage } from "@/components/CorePage";
import { Prices } from "@/components/ui";

export const metadata = {
  title: seoTitle("Visa Consultant Fees in Pakistan — Fixed Prices by Country | VisaConsultants.pk"),
  description: seoDescription("Our fixed visa service prices for every country, from PKR 4,500 for eVisas to full USA, Canada and Australia files. Official fees shown separately."),
  alternates: { canonical: "/pricing" },
  openGraph: ogFor("/pricing"),
  twitter: twFor(),
};

const faqs = [
  { q: "Are official visa fees included in your prices?", a: "No. Official fees are paid to the embassy or portal at cost and shown separately on every country page." },
  { q: "Why do prices differ by country?", a: "An eVisa takes a fraction of the work of a full Schengen or Canada file with appointments, letters and interview preparation." },
  { q: "Do children pay the full service fee?", a: "Children usually pay a reduced service fee when travelling with a parent on the same file." },
  { q: "When do I pay?", a: "50% on starting the file and 50% before submission, with a receipt for each payment." },
  ...pickBank(["money", "agency"], 20, "pricing"),
];

export default function Pricing() {
  const tiers = Object.entries(PACKAGES) as [keyof typeof PACKAGES, (typeof PACKAGES)["A"]][];
  return (
    <CorePage answer={`Our service fee depends on the country: eVisa and arrival-visa countries start low, while Schengen, UK, US, Canada and Australia files cost more because they need full document review and appointments. Every country page shows our exact price and, separately, the official embassy fee, which we pass on at cost with no mark-up.`} crumb="Pricing" eyebrow="Fixed & published" h1="Our prices — written down, before you pay" lead={`Four price bands cover all ${COUNTRIES.length} countries. Official fees are separate, at cost, and listed on each country page.`} faqs={faqs}>
      {tiers.map(([t, p]) => (
        <div key={t} className="block glass">
          <h2 className="mt0">{p.label}</h2>
          <p>{p.note}. Countries: {COUNTRIES.filter((c) => c.tier === t).map((c, i) => <span key={c.slug}>{i > 0 && ", "}<Link href={countryHref(c)}>{c.name}</Link></span>)}.</p>
          <Prices tier={t} compact />
        </div>
      ))}
      <div className="block glass">
        <h2 className="mt0">What each package includes</h2>
        <div className="tbl-wrap"><table className="tbl"><thead><tr><th>Basic</th><th>Standard</th><th>Premium</th></tr></thead><tbody>
          {Array.from({ length: Math.max(PACKAGE_FEATURES.basic.length, PACKAGE_FEATURES.standard.length, PACKAGE_FEATURES.premium.length) }).map((_, i) => (
            <tr key={i}><td>{PACKAGE_FEATURES.basic[i] ?? ""}</td><td>{PACKAGE_FEATURES.standard[i] ?? ""}</td><td>{PACKAGE_FEATURES.premium[i] ?? ""}</td></tr>
          ))}
        </tbody></table></div>
        <p className="small muted" style={{ marginTop: 10 }}>From {fmtPKR(PACKAGES.A.basic)}. Ask on WhatsApp ({SITE.whatsapp}) for a written quote.</p>
      </div>
    </CorePage>
  );
}
