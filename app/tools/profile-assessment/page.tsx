import { seoTitle, seoDescription, ogFor, twFor } from "@/lib/seo";
import Link from "next/link";
import { CorePage } from "@/components/CorePage";
import { ProfileAssessment } from "@/components/tools";
import { liteCountries, packagePrices } from "@/lib/lite";
import { pickBank, QA } from "@/lib/faqs";
import { SITE } from "@/lib/site";
import { TOOLS } from "@/lib/tools";

export const metadata = {
  title: seoTitle("Free Visa Profile Assessment — How Strong Is Your File? | VisaConsultancy.pk"),
  description: seoDescription("Free visit-visa profile assessment for Pakistanis: 7 quick steps on job, tax, income, savings, travel history and ties. Score out of 100 with fixes."),
  alternates: { canonical: "/tools/profile-assessment" },
  openGraph: ogFor("/tools/profile-assessment"),
  twitter: twFor(),
};

const faqs: QA[] = [
  { q: "Is the profile assessment free?", a: `Yes. If you send us your answers on WhatsApp, a consultant will reply with specific advice at no charge.` },
  { q: "Does a high score guarantee a visa?", a: `No. Embassies decide every case individually, and no one can guarantee a visa.` },
  { q: "What is the fastest way to improve a weak profile?", a: `Clean up your bank statement over a few months, collect proof of ties, and take a short trip to an eVisa country to start a travel history.` },
  ...pickBank(["refusals","money"], 20, "tool-profile-assessment"),
];

export default function Page() {
  return (
    <CorePage crumb="Free profile assessment" parent={{ name: "Tools", href: "/tools" }} eyebrow="Free tool · 3 minutes" h1="Free visa profile assessment" lead="Seven short steps covering what a visa officer weighs: your job and tax record, money, travel history and ties to Pakistan. You get a score out of 100 for your chosen destination, a breakdown by category and exactly what to fix before you pay any fees." faqs={faqs}>
      <ProfileAssessment whatsapp={SITE.whatsappHref} />
      <div className="block glass">
          <h2 className="mt0">What officers weigh</h2>
          <p>Every visit-visa decision comes down to three questions: <b>Is the trip believable?</b> <b>Can you afford it?</b> <b>Will you come back?</b> Income, savings history and travel record answer the first two; family, job and property answer the third.</p>
          <p className="mb0">A low score doesn't mean you can never travel. It usually means starting with an easier destination — an eVisa country builds the travel history that stronger visas look for.</p>
        </div>
      <div className="block glass">
        <h2 className="mt0">More free tools</h2>
        <ul>{TOOLS.filter((t) => t.href !== "/tools/profile-assessment").map((t) => <li key={t.href}><Link href={t.href}>{t.name}</Link> — {t.blurb}</li>)}</ul>
      </div>
    </CorePage>
  );
}
