import { ogFor, twFor } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { pickBank } from "@/lib/faqs";
import { CorePage } from "@/components/CorePage";
import { LEGAL } from "@/lib/legal";

export const metadata = { title: "Privacy Policy | VisaConsultancy.pk", description: "How Visa Consultants in Islamabad collects, uses, stores and deletes your personal data, passport copies and bank statements, and who we share them with.", alternates: { canonical: "/privacy-policy" },
  openGraph: ogFor("/privacy-policy"),
  twitter: twFor(), robots: { index: false, follow: true } };

export default function Legal() {
  const doc = LEGAL["privacy-policy"];
  return (
    <CorePage crumb="Privacy Policy" eyebrow={`Last updated ${SITE.feesCheckedOn}`} h1="Privacy Policy" lead="How we collect, use and protect your personal data and travel documents." faqs={pickBank(["documents", "agency"], 20, "privacy-policy")}>
      {doc.map((s) => (
        <div key={s.h} className="block glass"><h2 className="mt0">{s.h}</h2>{s.p.map((t, i) => <p key={i}>{t}</p>)}</div>
      ))}
    </CorePage>
  );
}
