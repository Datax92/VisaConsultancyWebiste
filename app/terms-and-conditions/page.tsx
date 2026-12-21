import { ogFor, twFor } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { pickBank } from "@/lib/faqs";
import { CorePage } from "@/components/CorePage";
import { LEGAL } from "@/lib/legal";

export const metadata = { title: "Terms & Conditions | VisaConsultants.pk", description: "The terms for our visa consultancy and travel services: service fees, official fees, refunds, timelines, your responsibilities and how we handle documents.", alternates: { canonical: "/terms-and-conditions" },
  openGraph: ogFor("/terms-and-conditions"),
  twitter: twFor(), robots: { index: false, follow: true } };

export default function Legal() {
  const doc = LEGAL["terms-and-conditions"];
  return (
    <CorePage crumb="Terms & Conditions" eyebrow={`Last updated ${SITE.feesCheckedOn}`} h1="Terms & Conditions" lead="The terms on which we provide visa consultancy and travel services." faqs={pickBank(["money", "refusals"], 20, "terms-and-conditions")}>
      {doc.map((s) => (
        <div key={s.h} className="block glass"><h2 className="mt0">{s.h}</h2>{s.p.map((t, i) => <p key={i}>{t}</p>)}</div>
      ))}
    </CorePage>
  );
}
