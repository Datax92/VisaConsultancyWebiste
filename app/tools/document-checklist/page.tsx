import { seoTitle, seoDescription, ogFor, twFor } from "@/lib/seo";
import Link from "next/link";
import { CorePage } from "@/components/CorePage";
import { ChecklistBuilder } from "@/components/tools2";
import { docsCountries } from "@/lib/lite";
import { SITE } from "@/lib/site";
import { pickBank, QA } from "@/lib/faqs";
import { TOOLS } from "@/lib/tools";
import { ToolGrid } from "@/components/ToolGrid";

export const metadata = {
  title: seoTitle("Visa Document Checklist Builder for Pakistanis"),
  description: seoDescription("Build your personal visa document checklist by country, profile and trip purpose. Tick items, save progress in your browser, print or send it on WhatsApp."),
  alternates: { canonical: "/tools/document-checklist" },
  openGraph: ogFor("/tools/document-checklist"),
  twitter: twFor(),
};

const faqs: QA[] = [
  { q: "Is this the official document list?", a: "It is built from each country's published requirements and what we see in real files. Embassies can always ask for more, so we confirm the final list for your case." },
  { q: "Are my ticks saved?", a: "Yes, in this browser only. Nothing is sent to us unless you press the WhatsApp button." },
  { q: "Do I need originals or copies?", a: "Bring originals plus one set of copies for sticker visas. For eVisas you upload clear scans." },
  ...pickBank(["documents", "family"], 20, "tool-document-checklist"),
];

export default function Page() {
  return (
    <CorePage crumb="Document checklist builder" parent={{ name: "Tools", href: "/tools" }} eyebrow="Free tool \u00b7 Documents" h1="Visa document checklist builder" lead="Choose the country, your situation and the purpose of the trip. You get a grouped checklist you can tick off as you go. It saves in your browser, prints neatly and sends to WhatsApp in one tap." faqs={faqs}>
      <ChecklistBuilder list={docsCountries()} whatsapp={SITE.whatsappHref} />
      <div className="block glass">
        <h2 className="mt0">Three rules for a clean file</h2>
        <ol className="tips">
          <li>Every date, name and amount should match across the form, letters, bookings and statement.</li>
          <li>Translations and attestations must be complete before you book the appointment.</li>
          <li>Put the documents in the order the checklist shows; officers notice an organised file.</li>
        </ol>
      </div>
      <div className="block glass">
        <h2 className="mt0">More free tools</h2>
        <ToolGrid exclude="/tools/document-checklist" />
      </div>
    </CorePage>
  );
}
