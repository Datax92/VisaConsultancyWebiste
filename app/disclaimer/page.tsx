import { ogFor, twFor } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { pickBank } from "@/lib/faqs";
import { CorePage } from "@/components/CorePage";
import { LEGAL } from "@/lib/legal";

export const metadata = { title: "Disclaimer | VisaConsultancy.pk", description: "Important limits on the visa information on VisaConsultancy.pk: fees and rules change, embassies decide every visa, and no consultant can guarantee approval.", alternates: { canonical: "/disclaimer" },
  openGraph: ogFor("/disclaimer"),
  twitter: twFor(), robots: { index: false, follow: true } };

export default function Legal() {
  const doc = LEGAL["disclaimer"];
  return (
    <CorePage crumb="Disclaimer" eyebrow={`Last updated ${SITE.feesCheckedOn}`} h1="Disclaimer" lead="Important limits on the information published on this website." faqs={pickBank(["general", "airport"], 20, "disclaimer")}>
      {doc.map((s) => (
        <div key={s.h} className="block glass"><h2 className="mt0">{s.h}</h2>{s.p.map((t, i) => <p key={i}>{t}</p>)}</div>
      ))}
    </CorePage>
  );
}
