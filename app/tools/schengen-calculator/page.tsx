import { seoTitle, seoDescription, ogFor, twFor } from "@/lib/seo";
import Link from "next/link";
import { CorePage } from "@/components/CorePage";
import { SchengenCalculator } from "@/components/tools";
import { liteCountries, packagePrices } from "@/lib/lite";
import { pickBank, QA } from "@/lib/faqs";
import { SITE } from "@/lib/site";
import { TOOLS } from "@/lib/tools";

export const metadata = {
  title: seoTitle("Schengen 90/180 Calculator — Count Your Remaining Days"),
  description: seoDescription("Free Schengen 90/180-day calculator: enter your past and planned stays to see days used, days remaining and the longest trip you can take on a given date."),
  alternates: { canonical: "/tools/schengen-calculator" },
  openGraph: ogFor("/tools/schengen-calculator"),
  twitter: twFor(),
};

const faqs: QA[] = [
  { q: "Do days in the UK count towards the 90 days?", a: `No. The UK, Ireland, Cyprus and non-Schengen Balkan countries are outside the Schengen area.` },
  { q: "Does the calculator store my dates?", a: `No. Everything is calculated in your browser and nothing is sent anywhere.` },
  { q: "What if my visa allows fewer days than 90?", a: `Your visa's 'duration of stay' box is the limit for that visa, even if the 90/180 rule would allow more.` },
  ...pickBank(["documents","travel"], 20, "tool-schengen-calculator"),
];

export default function Page() {
  return (
    <CorePage crumb="Schengen 90/180 calculator" parent={{ name: "Tools", href: "/tools" }} eyebrow="Free tool · Schengen" h1="Schengen 90/180-day calculator" lead="Enter your stays in the Schengen area to see how many of your 90 days you've used in any 180-day window, and the longest trip you can still take from a given date." faqs={faqs}>
      <SchengenCalculator />
      <div className="block glass">
          <h2 className="mt0">The rule in one paragraph</h2>
          <p className="mb0">On any day in the Schengen area, count back 180 days including today. The number of days you were inside must not exceed 90. Entry and exit days both count as full days. Read our <Link href="/blog/schengen-90-180-rule-explained">90/180 rule guide</Link> for worked examples.</p>
        </div>
      <div className="block glass">
        <h2 className="mt0">More free tools</h2>
        <ul>{TOOLS.filter((t) => t.href !== "/tools/schengen-calculator").map((t) => <li key={t.href}><Link href={t.href}>{t.name}</Link> — {t.blurb}</li>)}</ul>
      </div>
    </CorePage>
  );
}
