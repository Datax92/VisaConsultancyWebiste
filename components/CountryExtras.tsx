// Extra country-page sections, modelled on the structure of top-ranking
// "<Country> visa from Pakistan" pages: visa types, the Schengen rule, documents
// by applicant type, fees by age, processing by type, tips, services, summary,
// and a regional fee table. All wording and numbers are our own data.
import Link from "next/link";
import { priceFor, priceText, includesOfficial } from "@/lib/prices";
import { Country, COUNTRIES, REGION_LABEL, ROUTE_LABEL, feeText, feePKR, RATES, lcFirst } from "@/lib/countries";
import { countryHref } from "@/lib/routes";
import { SITE, fmtPKR, DROPBOX, isDropbox } from "@/lib/site";
import { hash } from "@/lib/faqs";

const ONLINE = ["evisa", "eta", "voa", "visafree"];
const isOnline = (c: Country) => ONLINE.includes(c.route);
const isSchengen = (c: Country) => c.region === "schengen";
/** Deterministic pick of n distinct items. Bounded loop: walks the list once from a seeded start. */
export const pick = <T,>(arr: T[], seed: string, n: number) => {
  const k = hash(seed);
  const len = arr.length;
  const out: T[] = [];
  for (let i = 0; i < len && out.length < n; i++) out.push(arr[(k + i * (len > 2 && len % 3 ? 3 : 1)) % len]);
  return [...new Set(out)];
};

/* ── Types of visas ─────────────────────────── */
export function VisaTypes({ c }: { c: Country }) {
  const n = c.name;
  return (
    <div className="block glass" id="types">
      <h2 className="mt0">Types of {n} visas for Pakistani citizens</h2>
      {isSchengen(c) ? (
        <>
          <h3>Short-stay Schengen visa (type C): what we handle</h3>
          <p>Valid for up to 90 days in any 180-day period across the whole Schengen area. Pakistani applicants use it for:</p>
          <ul>
            <li><b>Tourist visa:</b> sightseeing and holidays in {n} and neighbouring Schengen states</li>
            <li><b>Family visit visa:</b> visiting relatives legally resident in {n}, with an invitation and their residence documents</li>
            <li><b>Business visa:</b> meetings, trade fairs and client visits, with an invitation from a {n} company</li>
            <li><b>Events visa:</b> conferences, cultural or sports events with a registration or invitation</li>
          </ul>
          <h3>Airport transit visa (type A)</h3>
          <p>Only needed if you change planes at a {n} airport on certain routes without entering the country. Most Pakistani passengers flying via {n} to a third country should check this before booking.</p>
          <h3>Long-stay national visa (type D)</h3>
          <p className="mb0">For work, study or family reunification beyond 90 days. These are handled directly by {n}'s mission and are <b>outside our service</b>: we only prepare tourist, family-visit and short business files.</p>
        </>
      ) : (
        <>
          <p>A Pakistani passport holder visiting {n} for a short stay normally uses the <b>{ROUTE_LABEL[c.route].toLowerCase()}</b> route. Within it, the purpose of the trip decides the supporting documents:</p>
          <ul>
            <li><b>Tourist / visit visa:</b> holidays and sightseeing, stay {c.stay.toLowerCase()}</li>
            <li><b>Family visit:</b> staying with relatives in {n}; add their invitation and residence proof</li>
            <li><b>Business visit:</b> meetings or exhibitions; add an invitation from the {n} company and your own business documents</li>
            {!isOnline(c) && <li><b>Transit:</b> only if your connection requires leaving the airport in {n}</li>}
          </ul>
          <p className="mb0 small muted">Work, study and residence visas for {n} are a different process and are not part of our service.</p>
        </>
      )}
    </div>
  );
}

/* ── Schengen main-destination rule ─────────────────────────── */
export function SchengenRule({ c }: { c: Country }) {
  if (!isSchengen(c)) return null;
  const others = pick(COUNTRIES.filter((x) => x.region === "schengen" && x.slug !== c.slug), c.slug + "nb", 3);
  return (
    <div className="block glass" id="schengen">
      <h2 className="mt0">{c.name} visa and the Schengen area</h2>
      <p>
        {c.name} is one of 29 Schengen countries that share a single short-stay visa. A visa issued by {c.name} also lets you travel to{" "}
        {others.map((o, i) => <span key={o.slug}>{i > 0 && (i === others.length - 1 ? " and " : ", ")}<Link href={countryHref(o)}>{o.name}</Link></span>)} and the rest of the area, within the 90/180-day limit.
      </p>
      <ul>
        <li><b>Apply to {c.name} if</b> it is where you will spend the most nights.</li>
        <li><b>If nights are equal</b> across countries, apply to the country you enter first.</li>
        <li><b>Don't</b> choose {c.name} only because its appointments are easier: applying to the wrong mission is a common refusal reason.</li>
      </ul>
      <p className="small mb0">Count your days with our free <Link href="/tools/schengen-calculator">Schengen 90/180 calculator</Link>.</p>
    </div>
  );
}

/* ── Documents by applicant type ─────────────────────────── */
export function DocGroups({ c }: { c: Country }) {
  if (isOnline(c) || c.route === "sponsor" || c.advisory) return null;
  const n = c.name;
  const groups: [string, string[]][] = [
    ["If you are employed", ["Employer letter on letterhead: designation, salary, joining date and approved leave", "Last 3 months' payslips", "Copy of employment contract or appointment letter", "NOC from your department if you are a government employee"]],
    ["If you run a business", ["Business registration: SECP certificate, partnership deed or sole-proprietor NTN", "Chamber of Commerce membership certificate", "Business bank statement (6 months) alongside your personal one", "FBR tax returns and acknowledgements for the last 2 years"]],
    ["If you are retired", ["Pension book or pension statements for the last 6 months", "Proof of property or other regular income", "Family details of who stays behind in Pakistan"]],
    ["Students and dependants", ["Student card or enrolment letter, with leave from the institution", "Sponsor's letter, bank statement and income proof", "NADRA Family Registration Certificate (FRC) to prove the relationship"]],
    ["Children under 18", ["B-Form or birth certificate and FRC", "Consent letter from any parent not travelling, with their CNIC copy", "School letter confirming leave"]],
    [isSchengen(c) ? "Travel and insurance" : "Travel bookings", isSchengen(c)
      ? ["Return flight reservation and hotel bookings for every night", "Intra-Schengen travel (train, flight or car hire) if visiting several countries", "Travel medical insurance: minimum EUR 30,000 cover, valid in all Schengen states for the whole trip", "Day-by-day itinerary matching your bookings"]
      : ["Return flight reservation", "Hotel bookings or your host's invitation and address", "Day-by-day itinerary", "Travel insurance (recommended; sometimes requested)"]],
  ];
  return (
    <div className="block glass" id="documents-by-profile">
      <h2 className="mt0">{n} visa documents by applicant type</h2>
      <p>On top of the core checklist above, add the documents that match your situation. Prepare originals plus one photocopy set, and fill forms in capital letters.</p>
      <div className="doc-groups">
        {groups.map(([h, items]) => (
          <div key={h}>
            <h3>{h}</h3>
            <ul>{items.map((d) => <li key={d}>{d}</li>)}</ul>
          </div>
        ))}
      </div>
      <h3>Extra documents for a {n} business visa</h3>
      <ul className="mb0">
        <li>Invitation letter from the {n} company: your name, passport number, dates and purpose</li>
        <li>Proof of the business relationship (contracts, orders, correspondence)</li>
        <li>Your company profile and trade licence or registration</li>
      </ul>
    </div>
  );
}

/* ── Schengen price by age group ─────────────────────────── */
export function FeesByAge({ c }: { c: Country }) {
  if (!isSchengen(c) || !c.fee) return null;
  const eur = RATES.EUR;
  const rows: [string, string, string][] = [
    ["Adults (12 years and over)", "EUR 90", fmtPKR(90 * eur)],
    ["Children (6 to 11 years)", "EUR 45", fmtPKR(45 * eur)],
    ["Children under 6", "Free", "Free"],
    ["Airport transit visa (type A)", "EUR 90", fmtPKR(90 * eur)],
  ];
  return (
    <div className="block glass" id="price-by-age">
      <h2 className="mt0">{c.name} visa price by age group</h2>
      <div className="tbl-wrap">
        <table className="tbl">
          <thead><tr><th>Category</th><th>Official fee</th><th>Approx. in PKR</th></tr></thead>
          <tbody>{rows.map(([a, b, d]) => <tr key={a}><td>{a}</td><td>{b}</td><td>{d}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="small muted mb0">PKR amounts use an indicative rate (EUR 1 ≈ PKR {eur}). The visa centre adds its own service charge, paid at submission. Our visa file processing is separate and fixed: {priceText(priceFor(c)).replace(/^From/, "from")}.</p>
    </div>
  );
}

/* ── Processing time by application type (Schengen) ─────────── */
export function ProcessingByType({ c }: { c: Country }) {
  if (!isSchengen(c)) return null;
  return (
    <div className="block glass" id="processing-by-type">
      <h2 className="mt0">{c.name} visa processing time by visa type</h2>
      <div className="tbl-wrap">
        <table className="tbl">
          <thead><tr><th>Application</th><th>Typical decision time</th></tr></thead>
          <tbody>
            <tr><td>Tourist / family visit (type C)</td><td>{c.processing}</td></tr>
            <tr><td>Business visit (type C)</td><td>15 calendar days, longer if the invitation needs checking</td></tr>
            <tr><td>Peak season (May–August)</td><td>Up to 45 days; book the appointment early</td></tr>
            <tr><td>Appointment wait</td><td>Varies by city; check the visa centre's calendar before booking flights</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ── Pro tips (rotated per country) ─────────────────────────── */
const TIPS = [
  (c: Country) => `Start ${isOnline(c) ? "3–4" : isSchengen(c) ? "6–8" : "4–6"} weeks before your travel date for ${c.name}.`,
  () => "Keep six months of steady bank activity; avoid large deposits just before applying.",
  () => "Use cancellable, verifiable flight and hotel reservations, not purchased tickets.",
  (c: Country) => `Write a day-by-day itinerary for ${c.name} that matches every booking.`,
  () => "Make sure job title, salary and dates are identical on the form, letters and statement.",
  () => "Declare any previous refusal honestly; hiding one is worse than the refusal itself.",
  (c: Country) => isSchengen(c) ? "On a first Schengen trip, keep it to one or two countries." : `For a first trip, keep the ${c.name} itinerary simple and short.`,
  () => "Carry copies of every document you submitted when you fly.",
  () => "Get your NIMS polio certificate before the flight; airlines check it at departure.",
  () => "Apply in your own name and email so you control the application account.",
];
export function ProTips({ c }: { c: Country }) {
  if (c.advisory) return null;
  const tips = pick(TIPS, c.slug + "tips", 6).map((f) => f(c));
  return (
    <div className="block glass" id="tips">
      <h2 className="mt0">Tips for a successful {c.name} visa application</h2>
      <ol className="tips">{tips.map((t) => <li key={t}>{t}</li>)}</ol>
    </div>
  );
}

/* ── How we help + honest notices ─────────────────────────── */
export function HowWeHelp({ c }: { c: Country }) {
  if (c.advisory) return null;
  const n = c.name;
  const cards = [
    { h: "Flight tickets", p: `International fares to ${n} booked through our sister company O.S Travels & Tours, plus domestic flights in Pakistan.`, href: "/services/air-ticketing", cta: "Air tickets" },
    { h: "Travel insurance", p: isSchengen(c) ? "Schengen-compliant cover of EUR 30,000+ for the full trip, issued in minutes." : `Medical cover for your ${n} trip, from short stays to longer visits.`, href: "/services/travel-insurance", cta: "Get cover" },
    { h: "Refusal review", p: `Refused before? We read the refusal letter and tell you whether to re-apply for ${n}, and what to fix first.`, href: "/services/visa-refusal-review", cta: "Review my refusal" },
    { h: "No travel history?", p: "We suggest short, easier trips first so your passport shows stamps that strengthen later applications.", href: "/blog/travel-history-for-visa", cta: "Build history" },
  ];
  return (
    <div className="block glass" id="services">
      <h2 className="mt0">How Visa Consultancy helps with your {n} visa</h2>
      <p>
        Form filling, appointment booking, document review and a cover letter in your own name: everything in one file, with a fixed fee.
        {isDropbox(c.slug) && <> For {n}, files are lodged through {DROPBOX.company}, an authorised drop box.</>}
      </p>
      <div className="help-grid">
        {cards.map((k) => (
          <Link key={k.h} href={k.href} className="help-card">
            <b>{k.h}</b>
            <span>{k.p}</span>
            <em>{k.cta} →</em>
          </Link>
        ))}
      </div>
      <div className="notice notice-warn" style={{ marginTop: 16 }}>
        <b>Fake bank statements:</b> submitting an edited or "arranged" statement is fraud. Embassies verify statements with banks and share refusal data, and the result can be a long entry ban. We only work with genuine documents.
      </div>
      <p className="small muted mb0" style={{ marginTop: 10 }}>We handle tourist, family-visit and short business visas only. We do not process work permits or study visas for {n} or any other country.</p>
    </div>
  );
}

/* ── Summary / conclusion (data-driven, unique per country) ─────────── */
export function Summary({ c }: { c: Country }) {
  if (c.advisory) return null;
  const pkr = feePKR(c.fee);
  const fee = c.fee ? `${feeText(c.fee)}${pkr ? ` (about ${fmtPKR(pkr)})` : ""}` : "no visa fee";
  const lead = isOnline(c) ? "3–4 weeks" : isSchengen(c) ? "6–8 weeks" : "4–6 weeks";
  return (
    <div className="block glass" id="summary">
      <h2 className="mt0">{c.name} visa from Pakistan: summary</h2>
      <p className="mb0">
        For a Pakistani passport, {c.name} is a <b>{ROUTE_LABEL[c.route].toLowerCase()}</b> destination. The official fee is <b>{fee}</b>, processing takes <b>{c.processing.toLowerCase()}</b> and you can stay <b>{c.stay.toLowerCase()}</b>.
        {" "}You apply through {lcFirst(c.applyAt)}. Start about {lead} before you travel, keep your bank statement and bookings consistent, and
        {" "}<a href={`${SITE.whatsappHref}?text=${encodeURIComponent(`Hi, I need help with a ${c.name} visa.`)}`}>message us on WhatsApp</a> for a personal checklist and a fixed quote.
      </p>
    </div>
  );
}

/* ── Regional fee table ─────────────────────────── */
export function RegionFees({ c }: { c: Country }) {
  const list = COUNTRIES.filter((x) => x.region === c.region && x.slug !== c.slug && !x.advisory);
  if (list.length < 2) return null;
  const rows = pick(list, c.slug + "rf", 10).sort((a, b) => a.name.localeCompare(b.name));
  const label = isSchengen(c) ? "visa" : "visit visa";
  return (
    <div className="block glass" id="region-fees">
      <h2 className="mt0">{REGION_LABEL[c.region]} visas from Pakistan: fees compared</h2>
      <div className="tbl-wrap">
        <table className="tbl">
          <thead><tr><th>Destination</th><th>Official visa fee</th><th>Our price</th></tr></thead>
          <tbody>
            {rows.map((x) => (
              <tr key={x.slug}>
                <td><Link href={countryHref(x)}>{x.name} {x.region === "schengen" ? "visa" : label} from Pakistan</Link></td>
                <td>{feeText(x.fee)}</td>
                <td>{priceText(priceFor(x))}{includesOfficial(priceFor(x)) ? " (all-in)" : ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="small mb0" style={{ marginTop: 10 }}><Link href="/countries">See all {COUNTRIES.length} destinations →</Link></p>
    </div>
  );
}
