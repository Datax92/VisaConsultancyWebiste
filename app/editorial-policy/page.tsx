import { seoTitle, seoDescription, ogFor, twFor } from "@/lib/seo";
import Link from "next/link";
import { CorePage } from "@/components/CorePage";
import { pickBank } from "@/lib/faqs";
import { SITE } from "@/lib/site";

export const metadata = { title: seoTitle("Editorial Policy — How We Research Visa Information | VisaConsultants.pk"), description: seoDescription("How VisaConsultants.pk researches, checks and updates visa fees and rules: official sources first, dated checks, clear corrections and no paid rankings."), alternates: { canonical: "/editorial-policy" },
  openGraph: ogFor("/editorial-policy"),
  twitter: twFor(), };

export default function Page() {
  return (
    <CorePage crumb="Editorial policy" eyebrow="How we work" h1="Editorial policy" lead="Visa information is only useful if it's right. This page explains where ours comes from, how often we check it, and what we do when we get something wrong." faqs={pickBank(["agency", "general"], 20, "editorial-policy")}>
      <div className="block glass">
        <h2 className="mt0">Our standards</h2>
        <ul>
          <li><b>Official sources first.</b> Fees, routes and processing times come from government portals and embassy pages, which we link on every country page.</li>
          <li><b>Dated checks.</b> Every fee carries the date it was last checked ({SITE.feesCheckedOn}). Approximate PKR figures use indicative exchange rates.</li>
          <li><b>Honest uncertainty.</b> Where we can't confirm a fee or rule, the page says so, and we confirm it for you before you pay.</li>
          <li><b>Experience, not guesswork.</b> Tips and common mistakes come from files our consultants handle in Islamabad.</li>
          <li><b>No paid placement.</b> We don't accept payment to mention or rank other businesses. Our <Link href="/best-visa-consultants-in-pakistan">agency comparison</Link> is neutral and makes no claims about competitors' results.</li>
          <li><b>No guarantees.</b> We never promise a visa. Embassies decide.</li>
        </ul>
      </div>
      <div className="block glass">
        <h2 className="mt0">Corrections</h2>
        <p className="mb0">Spotted something out of date? Message us on <a href={SITE.whatsappHref}>WhatsApp</a> or email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. We check reports within two working days and update the page and its "last checked" date.</p>
      </div>
    </CorePage>
  );
}
