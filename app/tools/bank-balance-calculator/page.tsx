import { seoTitle, seoDescription, ogFor, twFor } from "@/lib/seo";
import Link from "next/link";
import { CorePage } from "@/components/CorePage";
import { FundsCalculator } from "@/components/tools2";
import { liteCountries } from "@/lib/lite";
import { SITE } from "@/lib/site";
import { pickBank, QA } from "@/lib/faqs";
import { TOOLS } from "@/lib/tools";
import { ToolGrid } from "@/components/ToolGrid";

export const metadata = {
  title: seoTitle("Bank Balance for Visa Calculator: How Much Do I Need?"),
  description: seoDescription("Bank balance calculator for Pakistani visa applicants: recommended closing balance by country, trip length, family size and travel style, in PKR."),
  alternates: { canonical: "/tools/bank-balance-calculator" },
  openGraph: ogFor("/tools/bank-balance-calculator"),
  twitter: twFor(),
};

const faqs: QA[] = [
  { q: "Is there an official minimum balance for a visit visa?", a: "Most embassies don't publish a fixed number. They check that your funds comfortably cover the trip and that your account shows regular income. Our figure is a practical target, not an official rule." },
  { q: "How long should the money be in my account?", a: "Ideally the balance builds steadily over 3\u20136 months. A large deposit just before applying is one of the most common refusal reasons." },
  { q: "Can a family member's account count?", a: "Yes, if a close relative sponsors you with a letter, their statement, and proof of relationship such as an FRC." },
  ...pickBank(["money", "refusals"], 20, "tool-bank-balance-calculator"),
];

export default function Page() {
  return (
    <CorePage crumb="Bank balance calculator" parent={{ name: "Tools", href: "/tools" }} eyebrow="Free tool \u00b7 Finances" h1="How much bank balance do I need for a visa?" lead="Pick a destination, trip length and family size. The calculator adds hotels, food, flights, visa fees and insurance, then a safety margin, and gives the closing balance your statement should show." faqs={faqs}>
      <FundsCalculator list={liteCountries()} whatsapp={SITE.whatsappHref} />
      <div className="block glass">
        <h2 className="mt0">What officers look for in a bank statement</h2>
        <ul>
          <li><b>Regular credits:</b> salary, business income or pension arriving every month.</li>
          <li><b>A steady balance:</b> one that grows gradually, not one that jumps the week before you apply.</li>
          <li><b>Spending that fits your income:</b> normal life, not a frozen account.</li>
          <li><b>Consistency:</b> the salary on your employer letter should match the credits in the statement.</li>
        </ul>
        <p className="mb0">Not sure your statement is strong enough? Send it to us on WhatsApp for a free check, or read our <Link href="/blog/bank-statement-for-visa-pakistan">bank statement guide</Link>.</p>
      </div>
      <div className="block glass">
        <h2 className="mt0">More free tools</h2>
        <ToolGrid exclude="/tools/bank-balance-calculator" />
      </div>
    </CorePage>
  );
}
