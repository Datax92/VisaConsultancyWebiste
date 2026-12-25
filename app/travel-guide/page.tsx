import Link from "next/link";
import { seoTitle, seoDescription, ogFor, twFor } from "@/lib/seo";
import { CorePage } from "@/components/CorePage";
import { TravelGuideChat } from "@/components/TravelGuide";
import { SITE } from "@/lib/site";
import type { QA } from "@/lib/faqs";

export const metadata = {
  title: seoTitle("Travel Guide: Visa Price, Documents & Process Assistant"),
  description: seoDescription("Ask our Travel Guide about visa prices, documents, processing times and refusal reasons for 192 countries. Instant answers from our own published prices and requirements."),
  alternates: { canonical: "/travel-guide" },
  openGraph: ogFor("/travel-guide"),
  twitter: twFor(),
};

const faqs: QA[] = [
  { q: "Where do the Travel Guide's answers come from?", a: "Only from this website: our country pages, published prices, document lists and refusal advice. If something isn't on the site, it points you to the right page or our visa desk on WhatsApp." },
  { q: "Can I ask in Urdu?", a: "Yes. It understands country names and common words like kaghzat, qeemat and کاغذات, and replies in English with the exact prices and documents." },
  { q: "Are the prices it quotes final?", a: "They are the prices published on our pricing and country pages. Official embassy fees can change, so confirm on WhatsApp before you pay or book." },
  { q: "Does it handle work or study visas?", a: "No. Like our consultancy, it covers visit, tourist, family and short business visas only." },
  { q: "Is my chat saved?", a: "No. Your questions never leave your browser: answers are worked out on your device and the conversation is kept for this session only. Don't type passport numbers or bank details anyway." },
];

export default function Page() {
  return (
    <CorePage crumb="Travel Guide" parent={{ name: "Tools", href: "/tools" }} eyebrow="Visa assistant · Free" h1="Travel Guide: ask about any visa" lead="Ask anything about visit visas from Pakistan: prices, documents, processing times, refusal letters. The Travel Guide answers instantly from our own published prices and requirements. Ask in English, Roman Urdu or Urdu." faqs={faqs}>
      <TravelGuideChat full />
      <div className="block glass">
        <h2 className="mt0">Good questions to ask</h2>
        <ul>
          <li>&ldquo;Thailand visa price for a family of four, and the documents?&rdquo;</li>
          <li>&ldquo;Canada visa refused, what should I fix?&rdquo;</li>
          <li>&ldquo;Italy visa process and processing time&rdquo;</li>
          <li>&ldquo;Dubai visa ke liye bank statement kitni honi chahiye?&rdquo;</li>
        </ul>
        <p className="mb0">Prefer a person? Message our visa desk on <a href={SITE.whatsappHref}>WhatsApp {SITE.whatsapp}</a>, see our <Link href="/pricing">prices</Link>, or read <Link href="/blog/visa-rejection-reasons">why visas get refused</Link>.</p>
      </div>
    </CorePage>
  );
}
