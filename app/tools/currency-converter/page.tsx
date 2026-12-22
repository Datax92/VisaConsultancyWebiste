import { seoTitle, seoDescription, ogFor, twFor } from "@/lib/seo";
import Link from "next/link";
import { CorePage } from "@/components/CorePage";
import { CurrencyConverter } from "@/components/tools2";
import { RATES } from "@/lib/countries";
import { pickBank, QA } from "@/lib/faqs";
import { TOOLS } from "@/lib/tools";
import { ToolGrid } from "@/components/ToolGrid";
import { CURRENCY_NAMES, LIVE_RATES_URL, LIVE_RATES_CREDIT, PAIR_CODES, pairHref } from "@/lib/currency";

export const metadata = {
  title: seoTitle("Currency Converter to PKR: Visa Fees & Travel Money"),
  description: seoDescription("Live currency converter for Pakistani travellers: EUR, GBP, USD, AED, SAR and 70 currencies to PKR and back, with bank-margin option and common visa fees in rupees."),
  alternates: { canonical: "/tools/currency-converter" },
  openGraph: ogFor("/tools/currency-converter"),
  twitter: twFor(),
};

const faqs: QA[] = [
  { q: "Which exchange rate do embassies use?", a: "Visa centres in Pakistan set their own rate, usually updated weekly or monthly. The converter shows the latest daily market rate (falling back to our monthly checked rate if it cannot load), so treat it as a guide." },
  { q: "How much do banks add when I pay by card abroad?", a: "Pakistani banks usually add a conversion margin and sometimes a fixed charge on foreign-currency card payments. Use the +2% or +4% option to budget, and check your own bank's schedule of charges." },
  { q: "Can I pay the visa fee in dollars?", a: "It depends on the mission. Most visa centres take PKR; some portals charge cards in the foreign currency." },
  { q: "Why is the PKR amount different at the visa centre?", a: "Because of their rate and any service charge they add on top of the official fee." },
  ...pickBank(["money", "general"], 20, "tool-currency-converter"),
];

export default function Page() {
  return (
    <CorePage crumb="Currency converter" parent={{ name: "Tools", href: "/tools" }} eyebrow="Free tool \u00b7 Fees" h1="Visa fee currency converter: foreign currency to PKR" lead="Embassies charge in their own currency. Convert any visa fee or travel budget between rupees and 70 currencies at the latest daily rate, add your bank's card margin, and see common visa fees in PKR with one tap." faqs={faqs}>
      <CurrencyConverter rates={RATES} names={CURRENCY_NAMES} liveUrl={LIVE_RATES_URL} credit={LIVE_RATES_CREDIT} />
      <div className="block glass">
        <h2 className="mt0">Popular currencies for Pakistani travellers</h2>
        <ul className="plain cols2 mb0">{PAIR_CODES.map((c) => <li key={c}><Link href={pairHref(c)}>{c} to PKR: {CURRENCY_NAMES[c]} to Pakistani Rupee</Link></li>)}</ul>
      </div>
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
