import { seoTitle, seoDescription, ogFor, twFor } from "@/lib/seo";
import Link from "next/link";
import { CorePage } from "@/components/CorePage";
import { TimelinePlanner } from "@/components/tools2";
import { liteCountries } from "@/lib/lite";
import { SITE } from "@/lib/site";
import { pickBank, QA } from "@/lib/faqs";
import { TOOLS } from "@/lib/tools";
import { ToolGrid } from "@/components/ToolGrid";

export const metadata = {
  title: seoTitle("Visa Timeline Planner: When Should I Apply?"),
  description: seoDescription("Visa timeline planner for Pakistanis: enter your travel date and destination to see when to collect documents, book the appointment and submit your file."),
  alternates: { canonical: "/tools/visa-timeline-planner" },
  openGraph: ogFor("/tools/visa-timeline-planner"),
  twitter: twFor(),
};

const faqs: QA[] = [
  { q: "How early can I apply for a Schengen visa?", a: "Up to 6 months before travel, and no later than 15 days before. In practice, 6\u20138 weeks ahead is the safe window from Pakistan." },
  { q: "Should I buy flight tickets before the visa?", a: "No. Use a verifiable reservation for the application and buy the ticket after the visa is issued." },
  { q: "What if my date is too close?", a: "Message us. Some eVisas have express options, and we can tell you honestly whether the date is realistic." },
  ...pickBank(["travel", "documents"], 20, "tool-visa-timeline-planner"),
];

export default function Page() {
  return (
    <CorePage crumb="Visa timeline planner" parent={{ name: "Tools", href: "/tools" }} eyebrow="Free tool \u00b7 Planning" h1="Visa timeline planner: when should I apply?" lead="Enter your travel date and destination. The planner works backwards from that date using the country's processing time, typical appointment waits and a safety buffer, and tells you when to start." faqs={faqs}>
      <TimelinePlanner list={liteCountries()} whatsapp={SITE.whatsappHref} />
      <div className="block glass">
        <h2 className="mt0">How the planner calculates</h2>
        <p className="mb0">It starts from the longest processing time the country publishes, adds a typical appointment wait (none for eVisas, about two to three weeks for visa centres), adds time to prepare documents, then keeps a week of buffer before your flight. Peak season (May–August for Europe, before Eid for the Gulf) can stretch every step.</p>
      </div>
      <div className="block glass">
        <h2 className="mt0">More free tools</h2>
        <ToolGrid exclude="/tools/visa-timeline-planner" />
      </div>
    </CorePage>
  );
}
