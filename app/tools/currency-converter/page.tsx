import { seoTitle, seoDescription, ogFor, twFor } from "@/lib/seo";
import Link from "next/link";
import { CorePage } from "@/components/CorePage";
import { CurrencyConverter } from "@/components/tools2";
import { RATES } from "@/lib/countries";
import { pickBank, QA } from "@/lib/faqs";
import { TOOLS } from "@/lib/tools";
import { ToolGrid } from "@/components/ToolGrid";

export const metadata = {
  title: seoTitle("Visa Fee Currency Converter: EUR, GBP, USD to PKR"),
  description: seoDescription("Convert visa fees to Pakistani rupees: EUR, GBP, USD, AED, SAR and 60+ currencies, with common visa fees like Schengen, UK and US in PKR."),
  alternates: { canonical: "/tools/currency-converter" },
  openGraph: ogFor("/tools/currency-converter"),
  twitter: twFor(),
};

const faqs: QA[] = [
  { q: "Which exchange rate do embassies use?", a: "Visa centres in Pakistan set their own rate, usually updated weekly or monthly. Our rates are indicative and checked monthly." },
  { q: "Can I pay the visa fee in dollars?", a: "It depends on the mission. Most visa centres take PKR; some portals charge cards in the foreign currency." },
  { q: "Why is the PKR amount different at the visa centre?", a: "Because of their rate and any service charge they add on top of the official fee." },
  ...pickBank(["money", "general"], 20, "tool-currency-converter"),
];

export default function Page() {
  return (
    <CorePage crumb="Currency converter" parent={{ name: "Tools", href: "/tools" }} eyebrow="Free tool \u00b7 Fees" h1="Visa fee currency converter: foreign currency to PKR" lead="Embassies charge in their own currency. Convert any visa fee to rupees, or rupees to any currency, and see the most common visa fees in PKR with one tap." faqs={faqs}>
      <CurrencyConverter rates={RATES} />
      <div className="block glass">
        <h2 className="mt0">Paying visa fees from Pakistan</h2>
        <ul className="mb0">
          <li><b>Visa centres (VFS, BLS, TLS, Gerry's):</b> usually cash or card in PKR at submission.</li>
          <li><b>eVisa portals:</b> international debit or credit card; check your bank allows online foreign payments.</li>
          <li><b>Card charges:</b> banks add a conversion margin, so budget a few percent extra.</li>
        </ul>
      </div>
      <div className="block glass">
        <h2 className="mt0">More free tools</h2>
        <ToolGrid exclude="/tools/currency-converter" />
      </div>
    </CorePage>
  );
}
