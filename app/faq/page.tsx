import { seoTitle, seoDescription, ogFor, twFor } from "@/lib/seo";
import { FAQ_BANK } from "@/lib/faqs";
import { countryHref, articleHref } from "@/lib/routes";
import { GUIDES } from "@/lib/pages";
import Link from "next/link";
import { CorePage } from "@/components/CorePage";

export const metadata = {
  title: seoTitle("Visa FAQs for Pakistani Travellers — 30+ Answers | VisaConsultancy.pk"),
  description: seoDescription("Answers to the most common visit-visa questions from Pakistani travellers: documents, bank statements, refusals, insurance, tickets and choosing an agency."),
  alternates: { canonical: "/faq" },
  openGraph: ogFor("/faq"),
  twitter: twFor(),
};

export default function Faq() {
  const faqs = Object.values(FAQ_BANK).flat();
  return (
    <CorePage answer="Most visit visas for Pakistanis need a passport valid for six months, a six-month bank statement, proof of a job or business, a return ticket, hotel booking and travel insurance. Apply 4–8 weeks ahead for embassy visas and 1–2 weeks for eVisas. Official fees are paid to the embassy; our service fee is separate." crumb="FAQs" eyebrow={`${faqs.length} answers`} h1="Visit visa questions, answered" lead="General answers that apply to most destinations. Each country page has its own 20–30 country-specific FAQs." faqs={faqs}>
      <div className="block glass">
        <h2 className="mt0">In-depth guides</h2>
        <ul>{GUIDES.map((g) => <li key={g.slug}><Link href={articleHref(g)}>{g.h1}</Link></li>)}</ul>
      </div>
    </CorePage>
  );
}
