import { seoTitle, seoDescription, ogFor, twFor } from "@/lib/seo";
import Link from "next/link";
import { CorePage } from "@/components/CorePage";
import { COUNTRIES, Country, ROUTE_LABEL, REGION_LABEL, feeText } from "@/lib/countries";
import { countryHref } from "@/lib/routes";
import { pickBank, QA } from "@/lib/faqs";
import { SITE } from "@/lib/site";
import { JsonLd } from "@/components/ui";

export const metadata = {
  title: seoTitle("Pakistani Passport Index 2026 — Visa-Free, On Arrival & eVisa Countries"),
  description: seoDescription("Every destination for a Pakistani passport, sorted by how easy entry is: visa-free, visa on arrival, eVisa/ETA, conditional, embassy visa and travel advisories."),
  alternates: { canonical: "/passport-index" },
  openGraph: ogFor("/passport-index"),
  twitter: twFor(),
};

const GROUPS: { key: string; title: string; note: string; test: (c: Country) => boolean }[] = [
  { key: "free", title: "Visa-free", note: "No visa needed before travel.", test: (c) => !c.advisory && c.route === "visafree" },
  { key: "voa", title: "Visa on arrival", note: "Visa or entry permit issued at the airport.", test: (c) => !c.advisory && c.route === "voa" },
  { key: "online", title: "eVisa or ETA", note: "Apply online before you fly.", test: (c) => !c.advisory && (c.route === "evisa" || c.route === "eta") },
  { key: "cond", title: "Easier with a US, UK or Schengen visa", note: "A visa you already hold can replace or speed up this one.", test: (c) => !c.advisory && c.route === "conditional" },
  { key: "sponsor", title: "Sponsored visa", note: "Filed by a local sponsor or authorised agent.", test: (c) => !c.advisory && c.route === "sponsor" },
  { key: "embassy", title: "Embassy or visa-centre visa", note: "Full document file before travel.", test: (c) => !c.advisory && (c.route === "embassy" || c.route === "vfs") },
  { key: "adv", title: "Travel advisory", note: "Leisure travel not advised at present.", test: (c) => !!c.advisory },
];

const faqs: QA[] = [
  { q: "How many countries can a Pakistani passport enter without an advance visa?", a: `In our current data, ${COUNTRIES.filter((c) => !c.advisory && (c.route === "visafree" || c.route === "voa")).length} destinations are visa-free or visa on arrival, and ${COUNTRIES.filter((c) => !c.advisory && (c.route === "evisa" || c.route === "eta")).length} more issue visas online.` },
  { q: "Why does your count differ from other passport rankings?", a: "Rankings count differently — some include territories, some count eVisas as visa-free. We count the 192 destinations on this site and show exactly how each one works." },
  { q: "How often is this index updated?", a: `With our country data — last checked ${SITE.feesCheckedOn}. Rules change, so confirm on the official portal before you travel.` },
  ...pickBank(["general", "travel"], 20, "passport-index"),
];

export default function PassportIndex() {
  const groups = GROUPS.map((g) => ({ ...g, list: COUNTRIES.filter(g.test).sort((a, b) => a.name.localeCompare(b.name)) }));
  return (
    <CorePage crumb="Passport index" parent={{ name: "Tools", href: "/tools" }} eyebrow={`${COUNTRIES.length} destinations · ${SITE.feesCheckedOn}`} h1="Pakistani passport index: every destination by ease of entry" lead="All 192 destinations on this site, grouped by how a Pakistani passport gets in, from no visa at all to a full embassy file. Click any country for fees, documents and FAQs." faqs={faqs}>
      <div className="stats" style={{ marginBottom: 18 }}>
        {groups.slice(0, 4).map((g) => <a key={g.key} href={`#${g.key}`} className="stat glass"><b className="grad">{g.list.length}</b><span className="muted small">{g.title}</span></a>)}
      </div>
      {groups.map((g) => (
        <div className="block glass" id={g.key} key={g.key}>
          <h2 className="mt0">{g.title} <span className="muted small">({g.list.length})</span></h2>
          <p className="small muted">{g.note}</p>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th>Country</th><th>Region</th><th>Route</th><th>Official fee</th><th>Stay</th></tr></thead>
              <tbody>
                {g.list.map((c) => (
                  <tr key={c.slug}><td><Link href={countryHref(c)}>{c.name}</Link></td><td>{REGION_LABEL[c.region]}</td><td>{ROUTE_LABEL[c.route]}</td><td>{feeText(c.fee)}</td><td>{c.stay}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Dataset", name: "Pakistani passport entry requirements", description: metadata.description, creator: { "@id": `${SITE.url}/#business` }, dateModified: "2026-12-19", url: `${SITE.url}/passport-index` }} />
    </CorePage>
  );
}
