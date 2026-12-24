import { seoTitle, seoDescription, ogFor, twFor } from "@/lib/seo";
import Link from "next/link";
import { CorePage } from "@/components/CorePage";
import { VisaCostTool } from "@/components/tools";
import { liteCountries } from "@/lib/lite";
import { pickBank, QA } from "@/lib/faqs";
import { SITE } from "@/lib/site";
import { TOOLS } from "@/lib/tools";

export const metadata = {
  title: seoTitle("Visa & Trip Cost Calculator for Pakistanis — Official + Service Fees"),
  description: seoDescription("Calculate the total visa cost for your family: one fixed price per country, with the embassy fee included for most visa countries, for any of 190+ destinations."),
  alternates: { canonical: "/tools/visa-cost-calculator" },
  openGraph: ogFor("/tools/visa-cost-calculator"),
  twitter: twFor(),
};

const faqs: QA[] = [
  { q: "Why is the official fee approximate?", a: `Embassies charge in their own currency and exchange rates move. We show the fee in its own currency on every country page.` },
  { q: "Is the embassy fee included?", a: `For most visa countries, such as Malaysia, Thailand and Vietnam, yes: our one price covers the embassy fee and our processing fee. For Schengen, UK, USA, Canada, Australia and New Zealand files, the embassy or visa-centre fee is paid separately, and the calculator adds it.` },
  { q: "Do children pay less?", a: `It depends on the country, and for some (such as Malaysia) a visa for a minor costs more. We confirm the price for each traveller in writing.` },
  { q: "Are there hidden charges?", a: `No. Our price is fixed and published, and anything else is quoted in writing before you pay.` },
  ...pickBank(["money","agency"], 20, "tool-visa-cost-calculator"),
];

export default function Page() {
  return (
    <CorePage crumb="Trip & visa cost calculator" parent={{ name: "Tools", href: "/tools" }} eyebrow="Free tool · Budgets" h1="Visa and trip cost calculator" lead="Choose a country and the number of travellers to see the full cost in rupees, embassy fee and our fee together, before you commit to anything." faqs={faqs}>
      <VisaCostTool list={liteCountries()} whatsapp={SITE.whatsappHref} />
      <div className="block glass">
          <h2 className="mt0">What's included — and what isn't</h2>
          <ul>
            <li><b>Official fee:</b> paid to the embassy or portal, shown at indicative exchange rates.</li>
            <li><b>Our service fee:</b> fixed and published on our <Link href="/pricing">pricing page</Link>.</li>
            <li><b>Not included:</b> visa-centre charges, flights, hotels and insurance — we quote those separately if you want them.</li>
          </ul>
        </div>
      <div className="block glass">
        <h2 className="mt0">More free tools</h2>
        <ul>{TOOLS.filter((t) => t.href !== "/tools/visa-cost-calculator").map((t) => <li key={t.href}><Link href={t.href}>{t.name}</Link> — {t.blurb}</li>)}</ul>
      </div>
    </CorePage>
  );
}
