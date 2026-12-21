import { seoTitle, seoDescription, ogFor, twFor } from "@/lib/seo";
import Link from "next/link";
import { CorePage } from "@/components/CorePage";
import { VisaChecker } from "@/components/tools";
import { liteCountries, packagePrices } from "@/lib/lite";
import { pickBank, QA } from "@/lib/faqs";
import { SITE } from "@/lib/site";
import { TOOLS } from "@/lib/tools";

export const metadata = {
  title: seoTitle("Visa Requirement Checker for Pakistani Passport — 192 Countries"),
  description: seoDescription("Check visa requirements for a Pakistani passport: pick any of 192 countries to see the visa type, official fee, processing time and maximum stay."),
  alternates: { canonical: "/tools/visa-checker" },
  openGraph: ogFor("/tools/visa-checker"),
  twitter: twFor(),
};

const faqs: QA[] = [
  { q: "How many countries can Pakistanis visit without a visa?", a: `Only a small number allow entry without any visa; more offer visas on arrival or online. Our passport index lists every destination by entry type.` },
  { q: "Is this checker official?", a: `No. It's our own summary of official sources, last checked ${SITE.feesCheckedOn}. Always confirm on the official portal linked from each country page.` },
  { q: "Why do some countries say the fee is set by the embassy?", a: `For less-travelled destinations the fee changes and isn't always published. We confirm it for your passport before you pay anything.` },
  ...pickBank(["general","documents"], 20, "tool-visa-checker"),
];

export default function Page() {
  return (
    <CorePage crumb="Visa requirement checker" parent={{ name: "Tools", href: "/tools" }} eyebrow="Free tool · 192 countries" h1="Check visa requirements for a Pakistani passport" lead="Pick a destination to see how a Pakistani passport gets in: visa-free, on arrival, online or through an embassy — with the official fee, processing time and how long you can stay." faqs={faqs}>
      <VisaChecker list={liteCountries()} whatsapp={SITE.whatsappHref} />
      <div className="block glass">
          <h2 className="mt0">How to read the result</h2>
          <ul>
            <li><b>Visa-free / visa on arrival</b> — no application before travel, but airlines still check your passport validity, return ticket and hotel booking.</li>
            <li><b>eVisa / ETA</b> — apply online on the official portal; print the approval.</li>
            <li><b>Embassy or visa-centre visa</b> — a full document file, often with biometrics; plan weeks ahead.</li>
            <li><b>Conditional</b> — faster or visa-free if you already hold a valid US, UK or Schengen visa.</li>
          </ul>
          <p className="mb0">Every result links to the full country guide with the document checklist, the official portal and 20+ answered questions.</p>
        </div>
      <div className="block glass">
        <h2 className="mt0">More free tools</h2>
        <ul>{TOOLS.filter((t) => t.href !== "/tools/visa-checker").map((t) => <li key={t.href}><Link href={t.href}>{t.name}</Link> — {t.blurb}</li>)}</ul>
      </div>
    </CorePage>
  );
}
