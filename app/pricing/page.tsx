import { seoTitle, seoDescription, ogFor, twFor } from "@/lib/seo";
import Link from "next/link";
import { countryHref } from "@/lib/routes";
import { PACKAGES, fmtPKR, SITE } from "@/lib/site";
import { COUNTRIES, type Country } from "@/lib/countries";
import { pickBank } from "@/lib/faqs";
import { CorePage } from "@/components/CorePage";
import { priceFor, priceText, INCLUDES, type Price } from "@/lib/prices";

export const metadata = {
  title: seoTitle("Visa Prices in Pakistan — One All-Inclusive Price per Country | VisaConsultancy.pk"),
  description: seoDescription("One fixed visa price per country, embassy fee included: Thailand PKR 18,000, Malaysia PKR 13,000, Vietnam PKR 15,000 and more. No packages, no hidden charges."),
  alternates: { canonical: "/pricing" },
  openGraph: ogFor("/pricing"),
  twitter: twFor(),
};

const faqs = [
  { q: "Is the embassy fee included in your price?", a: "Yes, for visa countries such as Thailand, Malaysia, Vietnam, Singapore, Indonesia, Nepal and Azerbaijan: one price covers the embassy fee and our processing fee. For Schengen, UK, USA, Canada, Australia and New Zealand files, our price is for file processing and the embassy or visa-centre fee is paid separately." },
  { q: "Do you have Basic, Standard or Premium packages?", a: "No. Each country has one price that covers the full service. Some countries have options, such as urgent processing or a longer stay, and those are listed with their own price." },
  { q: "Do children pay the same?", a: "It depends on the country. For Malaysia, a visa for a minor costs more than an adult's. We confirm the price for every traveller in writing before you pay." },
  { q: "When do I pay?", a: "50% on starting the file and 50% before submission, with a receipt for each payment." },
  ...pickBank(["money", "agency"], 20, "pricing"),
];

type Row = { c: Country; p: Price };

function PriceTable({ rows, allIn }: { rows: Row[]; allIn: boolean }) {
  return (
    <div className="tbl-wrap"><table className="tbl">
      <thead><tr><th>Country</th><th>{allIn ? "All-inclusive price" : "File processing"}</th><th>Options</th><th>Processing</th></tr></thead>
      <tbody>{rows.map(({ c, p }) => (
        <tr key={c.slug}>
          <td><Link href={countryHref(c)}>{c.name}</Link></td>
          <td><b>{priceText(p)}</b></td>
          <td className="small">{p.options ? p.options.map((o) => `${o.name}: ${o.pkr ? fmtPKR(o.pkr) : o.usd ? `USD ${o.usd}` : o.note}`).join(" · ") : "—"}</td>
          <td className="small">{p.detail?.processing ?? "Ask us"}</td>
        </tr>
      ))}</tbody>
    </table></div>
  );
}

export default function Pricing() {
  const rows = COUNTRIES.filter((c) => !c.advisory).map((c) => ({ c, p: priceFor(c) })).sort((a, b) => a.c.name.localeCompare(b.c.name));
  const allIn = rows.filter((r) => r.p.kind === "all-in");
  const files = rows.filter((r) => r.p.kind === "file");
  const other = rows.filter((r) => r.p.kind === "service");
  const tiers = Object.entries(PACKAGES) as [keyof typeof PACKAGES, (typeof PACKAGES)["A"]][];
  return (
    <CorePage answer={`We charge one fixed price per country, with no Basic, Standard or Premium packages. For visa countries the price includes the embassy fee and our processing fee: Thailand ${priceText(priceFor({ slug: "thailand", tier: "A" }))}, Malaysia ${priceText(priceFor({ slug: "malaysia", tier: "A" }))}, Vietnam ${priceText(priceFor({ slug: "vietnam", tier: "A" }))}. For Schengen, UK, USA and Canada we charge for file processing, and the embassy fee is paid separately.`} crumb="Pricing" eyebrow="Fixed & published" h1="Visa prices: one price per country, embassy fee included" lead="No packages and no hidden charges. The price below is what you pay us, and for visa countries it already includes the embassy fee." faqs={faqs}>
      <div className="block glass">
        <h2 className="mt0">All-inclusive visa prices</h2>
        <p>One payment covers the embassy / visa fee and our processing fee.</p>
        <PriceTable rows={allIn} allIn />
        <h3>Every all-inclusive price covers</h3>
        <ul>{INCLUDES["all-in"].map((f) => <li key={f}>{f}</li>)}</ul>
      </div>

      <div className="block glass">
        <h2 className="mt0">Visa file processing: Schengen, UK, USA, Canada, Australia</h2>
        <p>Our price for preparing and lodging the full file. The embassy or visa-centre fee is paid separately, at cost, and is shown on each country page.</p>
        <PriceTable rows={files} allIn={false} />
        <h3>File processing covers</h3>
        <ul>{INCLUDES.file.map((f) => <li key={f}>{f}</li>)}</ul>
      </div>

      <div className="block glass">
        <h2 className="mt0">Other countries</h2>
        <p>For countries not listed above, our service fee starts at the price below and we send an exact written quote on WhatsApp ({SITE.whatsapp}). The embassy fee is extra.</p>
        {tiers.map(([t, b]) => {
          const list = other.filter((r) => r.c.tier === t);
          if (!list.length) return null;
          return (
            <p key={t}><b>{b.label}: from {fmtPKR(b.from)}.</b> {list.map((r, i) => <span key={r.c.slug}>{i > 0 && ", "}<Link href={countryHref(r.c)}>{r.c.name}</Link></span>)}.</p>
          );
        })}
      </div>
    </CorePage>
  );
}
