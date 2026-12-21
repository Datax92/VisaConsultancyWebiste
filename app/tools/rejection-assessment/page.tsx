import { seoTitle, seoDescription, ogFor, twFor } from "@/lib/seo";
import Link from "next/link";
import { CorePage } from "@/components/CorePage";
import { RefusalDecoder } from "@/components/tools";
import { liteCountries, packagePrices } from "@/lib/lite";
import { pickBank, QA } from "@/lib/faqs";
import { SITE } from "@/lib/site";
import { TOOLS } from "@/lib/tools";

export const metadata = {
  title: seoTitle("Visa Refusal Reason Decoder — What to Fix Before Re-applying"),
  description: seoDescription("Decode your visa refusal letter: tick the Schengen, UK or US refusal grounds and get a prioritised plan and timing for your re-application from Pakistan."),
  alternates: { canonical: "/tools/rejection-assessment" },
  openGraph: ogFor("/tools/rejection-assessment"),
  twitter: twFor(),
};

const faqs: QA[] = [
  { q: "How soon can I re-apply after a refusal?", a: `There's usually no legal waiting period, but re-applying without fixing the cause rarely works. Our decoder suggests timing based on the reasons you tick.` },
  { q: "Does a Schengen refusal affect a UK or US application?", a: `You must declare it, and officers will consider it — but a well-explained refusal followed by a stronger file is not the end of the road.` },
  { q: "Can you review my refusal letter?", a: `Yes — send a photo on WhatsApp. Our refusal review service explains what went wrong and whether a new application is worth it.` },
  ...pickBank(["refusals","documents"], 20, "tool-rejection-assessment"),
];

export default function Page() {
  return (
    <CorePage crumb="Refusal reason decoder" parent={{ name: "Tools", href: "/tools" }} eyebrow="Free tool · Refusals" h1="Visa refused? Decode the reasons and plan the re-application" lead="Refusal letters use standard wording. Tick the reasons on yours to see what each one really means, what fixes it, and how long to wait before applying again." faqs={faqs}>
      <RefusalDecoder whatsapp={SITE.whatsappHref} />
      <div className="block glass">
          <h2 className="mt0">Before you re-apply</h2>
          <ul>
            <li>Read the whole letter: Schengen refusals tick numbered grounds; UK letters quote paragraph numbers; US 214(b) refusals are given at the window.</li>
            <li>Never hide the refusal on your next form — every major visa form asks about it.</li>
            <li>Re-applying with the same file usually gets the same answer. Change what the letter points to.</li>
            <li>Schengen refusals can be appealed within the deadline on the letter; UK visit refusals generally can't be appealed, only re-applied.</li>
          </ul>
        </div>
      <div className="block glass">
        <h2 className="mt0">More free tools</h2>
        <ul>{TOOLS.filter((t) => t.href !== "/tools/rejection-assessment").map((t) => <li key={t.href}><Link href={t.href}>{t.name}</Link> — {t.blurb}</li>)}</ul>
      </div>
    </CorePage>
  );
}
