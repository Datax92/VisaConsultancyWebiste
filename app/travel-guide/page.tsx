import Link from "next/link";
import { seoTitle, seoDescription, ogFor, twFor } from "@/lib/seo";
import { CorePage } from "@/components/CorePage";
import { TravelGuideChat } from "@/components/TravelGuide";
import { SITE } from "@/lib/site";
import type { QA } from "@/lib/faqs";

export const metadata = {
  title: seoTitle("Travel Guide: AI Visa Assistant for Pakistanis"),
  description: seoDescription("Ask our AI Travel Guide about visa prices, documents, processing times and refusal reasons for 192 countries. Answers in English, Urdu or Roman Urdu, from our own published information."),
  alternates: { canonical: "/travel-guide" },
  openGraph: ogFor("/travel-guide"),
  twitter: twFor(),
};

const faqs: QA[] = [
  { q: "Where do the Travel Guide's answers come from?", a: "Only from this website: our country pages, published prices, guides and refusal advice. If something isn't on the site, it says so and points you to our visa desk on WhatsApp." },
  { q: "Can I ask in Urdu?", a: "Yes. Ask in English, Urdu or Roman Urdu and it replies in the same language." },
  { q: "Are the prices it quotes final?", a: "They are the prices published on our pricing and country pages. Official embassy fees can change, so confirm on WhatsApp before you pay or book." },
  { q: "Does it handle work or study visas?", a: "No. Like our consultancy, it covers visit, tourist, family and short business visas only." },
  { q: "Is my chat saved?", a: "The conversation stays in your browser for this session only, so the floating chat and this page show the same messages. Don't share passport numbers or bank details in the chat." },
];

export default function Page() {
  return (
    <CorePage crumb="Travel Guide" parent={{ name: "Tools", href: "/tools" }} eyebrow="AI assistant · Free" h1="Travel Guide: your AI visa assistant" lead="Ask anything about visit visas from Pakistan: prices, documents, processing times, refusal letters. The Travel Guide answers from our own published information, in English, Urdu or Roman Urdu." faqs={faqs}>
      {process.env.GEMINI_API_KEY ? <TravelGuideChat full /> : (
        <div className="block glass">
          <h2 className="mt0">The Travel Guide is being switched on</h2>
          <p className="mb0">Our AI assistant will be live here shortly. Until then, our visa desk answers the same questions on <a href={SITE.whatsappHref}>WhatsApp {SITE.whatsapp}</a>.</p>
        </div>
      )}
      <div className="block glass">
        <h2 className="mt0">Good questions to ask</h2>
        <ul>
          <li>&ldquo;Thailand visa price for a family of four, and the documents?&rdquo;</li>
          <li>&ldquo;My Canada visa was refused under 179(b). What should I fix?&rdquo;</li>
          <li>&ldquo;Which Schengen country should I apply to for a 10-day trip to France and Italy?&rdquo;</li>
          <li>&ldquo;Dubai visa ke liye bank statement kitni honi chahiye?&rdquo;</li>
        </ul>
        <p className="mb0">Prefer a person? Message our visa desk on <a href={SITE.whatsappHref}>WhatsApp {SITE.whatsapp}</a>, see our <Link href="/pricing">prices</Link>, or read <Link href="/blog/visa-rejection-reasons">why visas get refused</Link>.</p>
      </div>
    </CorePage>
  );
}
