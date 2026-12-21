import { seoTitle, seoDescription, ogFor, twFor } from "@/lib/seo";
import Link from "next/link";
import { CorePage } from "@/components/CorePage";
import { COUNTRIES, REGION_LABEL, ROUTE_LABEL, Region, Route, feePKR, feeText } from "@/lib/countries";
import { countryHref } from "@/lib/routes";
import { pickBank, QA } from "@/lib/faqs";
import { SITE, fmtPKR } from "@/lib/site";

export const metadata = {
  title: seoTitle("Pakistani Passport Visa Report 2026 — Fees, Routes & Regions"),
  description: seoDescription("Data report on visit visas for Pakistani passport holders in 2026: how entry routes split by region, the cheapest official visa fees and where online visas are growing."),
  alternates: { canonical: "/visa-trends-report" },
  openGraph: ogFor("/visa-trends-report"),
  twitter: twFor(),
};

export default function Report() {
  const open = COUNTRIES.filter((c) => !c.advisory);
  const byRoute = (Object.keys(ROUTE_LABEL) as Route[]).map((r) => [r, open.filter((c) => c.route === r).length] as const).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]);
  const regions = (Object.keys(REGION_LABEL) as Region[]).map((r) => {
    const l = COUNTRIES.filter((c) => c.region === r);
    const easy = l.filter((c) => !c.advisory && ["visafree", "voa", "evisa", "eta"].includes(c.route)).length;
    return { r, n: l.length, easy, pct: l.length ? Math.round((easy / l.length) * 100) : 0 };
  }).sort((a, b) => b.pct - a.pct);
  const priced = open.filter((c) => feePKR(c.fee) > 0).sort((a, b) => feePKR(a.fee) - feePKR(b.fee));
  const free = open.filter((c) => !c.fee);
  const total = COUNTRIES.length;
  const easyAll = open.filter((c) => ["visafree", "voa", "evisa", "eta"].includes(c.route)).length;
  const faqs: QA[] = [
    { q: "What share of destinations can Pakistanis enter without an embassy visit?", a: `${easyAll} of ${total} destinations on this site (${Math.round((easyAll / total) * 100)}%) are visa-free, visa on arrival or online.` },
    { q: "Which region is easiest for a Pakistani passport?", a: `By share of easy-entry destinations: ${REGION_LABEL[regions[0].r]} (${regions[0].pct}%), then ${REGION_LABEL[regions[1].r]} (${regions[1].pct}%).` },
    { q: "Where does this data come from?", a: `Our country database, built from official portals and last checked ${SITE.feesCheckedOn}. See our sources page.` },
    ...pickBank(["general", "money"], 20, "visa-trends-report"),
  ];
  return (
    <CorePage crumb="Visa report 2026" eyebrow={`Data · ${SITE.feesCheckedOn}`} h1="Pakistani passport visa report 2026" lead={`What our ${total}-country database says about visit visas for Pakistani passport holders: how people get in, where it's easiest, and what it costs.`} faqs={faqs}>
      <div className="block glass">
        <h2 className="mt0">Key findings</h2>
        <ul>
          <li><b>{easyAll} of {total}</b> destinations ({Math.round((easyAll / total) * 100)}%) can be entered without visiting an embassy: visa-free, on arrival or online.</li>
          <li><b>{free.length}</b> destinations charge no visa fee at all.</li>
          <li><b>{COUNTRIES.filter((c) => c.advisory).length}</b> destinations are under travel advisories and excluded from leisure planning.</li>
          <li>The cheapest published visa fee is <b>{priced[0] && `${priced[0].name} (${feeText(priced[0].fee)})`}</b>; the most expensive is <b>{priced.at(-1) && `${priced.at(-1)!.name} (${feeText(priced.at(-1)!.fee)})`}</b>.</li>
        </ul>
      </div>
      <div className="block glass">
        <h2 className="mt0">How Pakistanis get in: entry routes</h2>
        <div className="bars">
          {byRoute.map(([r, n]) => (
            <div key={r} className="bar"><span>{ROUTE_LABEL[r]}</span><i style={{ width: `${(n / byRoute[0][1]) * 100}%` }} /><b>{n}</b></div>
          ))}
        </div>
      </div>
      <div className="block glass">
        <h2 className="mt0">Easiest regions</h2>
        <div className="tbl-wrap"><table className="tbl"><thead><tr><th>Region</th><th>Destinations</th><th>Easy entry</th><th>Share</th></tr></thead>
          <tbody>{regions.map((x) => <tr key={x.r}><td>{REGION_LABEL[x.r]}</td><td>{x.n}</td><td>{x.easy}</td><td>{x.pct}%</td></tr>)}</tbody></table></div>
      </div>
      <div className="block glass">
        <h2 className="mt0">Lowest official visa fees (in PKR)</h2>
        <div className="tbl-wrap"><table className="tbl"><thead><tr><th>Country</th><th>Route</th><th>Official fee</th><th>≈ PKR</th></tr></thead>
          <tbody>{priced.slice(0, 12).map((c) => <tr key={c.slug}><td><Link href={countryHref(c)}>{c.name}</Link></td><td>{ROUTE_LABEL[c.route]}</td><td>{feeText(c.fee)}</td><td>{fmtPKR(feePKR(c.fee))}</td></tr>)}</tbody></table></div>
        <p className="small muted mb0">Free-entry destinations are excluded from this table. Fees at indicative exchange rates.</p>
      </div>
      <p className="small muted">Methodology: counts cover the {total} destinations on this site. Routes are as published by each country's official portal; see <Link href="/sources">sources</Link> and <Link href="/editorial-policy">editorial policy</Link>.</p>
    </CorePage>
  );
}
