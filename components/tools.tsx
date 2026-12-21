"use client";
import Link from "next/link";
import { useMemo, useState } from "react";

export type LiteCountry = {
  slug: string; name: string; code: string; href: string; region: string;
  route: string; routeLabel: string; fee: string; feePKR: number; processing: string; stay: string;
  applyAt: string; portal: string; tier: string; advisory: boolean; verify: boolean;
  price: { basic: number; standard: number; premium: number };
};
type Prices = Record<string, { basic: number; standard: number; premium: number; label: string }>;
const pkr = (n: number) => `PKR ${Math.round(n).toLocaleString("en-US")}`;
const wa = (base: string, text: string) => `${base}?text=${encodeURIComponent(text)}`;

function CountrySelect({ list, value, onChange }: { list: LiteCountry[]; value: string; onChange: (s: string) => void }) {
  return (
    <select className="field" value={value} onChange={(e) => onChange(e.target.value)} aria-label="Destination country">
      <option value="">Choose a destination…</option>
      {list.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
    </select>
  );
}

/* ── 1. Visa requirement checker ─────────── */
export function VisaChecker({ list, whatsapp }: { list: LiteCountry[]; whatsapp: string }) {
  const [slug, setSlug] = useState("");
  const c = list.find((x) => x.slug === slug);
  const tone = !c ? "" : c.advisory ? "bad" : ["visafree", "voa"].includes(c.route) ? "good" : ["evisa", "eta"].includes(c.route) ? "ok" : "warn";
  return (
    <div className="tool glass">
      <label className="small muted">I hold a <b>Pakistani passport</b> and want to visit:</label>
      <CountrySelect list={list} value={slug} onChange={setSlug} />
      {c && (
        <div className={`result r-${tone}`}>
          <div className="result-head">
            <img src={`https://flagcdn.com/w80/${c.code}.png`} alt="" width={40} height={28} />
            <div><b>{c.name}</b><span>{c.advisory ? "Travel advisory in force" : c.routeLabel}</span></div>
          </div>
          {c.advisory ? (
            <p className="mb0">Leisure travel isn't advised at the moment. Read the advisory on the country page before making any plans.</p>
          ) : (
            <dl className="kv">
              <dt>Official fee</dt><dd>{c.fee}{c.feePKR ? ` (≈ ${pkr(c.feePKR)})` : ""}</dd>
              <dt>Processing</dt><dd>{c.processing}</dd>
              <dt>Stay</dt><dd>{c.stay}</dd>
              <dt>Apply</dt><dd>{c.applyAt}</dd>
            </dl>
          )}
          {c.verify && !c.advisory && <p className="small muted">Few Pakistanis travel here — we confirm the current rule before you book.</p>}
          <div className="btn-row">
            <Link className="btn btn-primary" href={c.href}>Full {c.name} guide</Link>
            {!c.advisory && <a className="btn btn-wa" href={wa(whatsapp, `Hi, I want help with a ${c.name} visa.`)}>Ask on WhatsApp</a>}
          </div>
        </div>
      )}
    </div>
  );
}

/* ── 2. Profile assessment: see components/assessment.tsx ─────────── */
export { ProfileAssessment } from "./assessment";

/* ── 3. Refusal reason decoder ─────────── */
const REASONS: { id: string; label: string; where: string; means: string; fix: string; weight: number }[] = [
  { id: "purpose", label: "Purpose and conditions of the stay were not justified", where: "Schengen ground 2", means: "The officer couldn't see a clear, believable plan for the trip.", fix: "Day-by-day itinerary, bookings that match it, and a cover letter that explains why this trip and why now.", weight: 2 },
  { id: "means", label: "Insufficient means of subsistence", where: "Schengen ground 3 · UK V4.2(e)", means: "Funds looked too low, too new or unexplained.", fix: "Six months of steady statements, a maintenance certificate, and documents for any large deposit.", weight: 3 },
  { id: "return", label: "Intention to leave before the visa expires could not be established", where: "Schengen ground 9 · UK V4.2(a)(c) · US 214(b)", means: "Your ties to Pakistan weren't convincing.", fix: "Employer leave letter, property or business documents, family evidence — and a shorter, simpler first trip.", weight: 3 },
  { id: "docs", label: "Documents were not reliable / false information", where: "Schengen ground 1 · UK V3.5–V3.6", means: "Something didn't check out — a booking, letter or statement.", fix: "Serious: don't re-apply until every document is genuine and verifiable. Get advice before the next application.", weight: 4 },
  { id: "insurance", label: "No valid travel medical insurance", where: "Schengen ground 10", means: "Insurance missing, too little cover or wrong dates.", fix: "Schengen-compliant policy with at least €30,000 cover for the full trip.", weight: 1 },
  { id: "previous", label: "Previous refusal or immigration history not disclosed", where: "UK V3.7 · US DS-160", means: "A past refusal or overstay was left off the form.", fix: "Always declare history. Non-disclosure is often treated more harshly than the original refusal.", weight: 4 },
  { id: "sponsor", label: "Sponsor's circumstances were not proven", where: "All missions", means: "The person paying didn't show income, status or relationship.", fix: "Sponsor's statement, income proof, ID and NADRA FRC to prove the relationship.", weight: 2 },
  { id: "inconsistent", label: "Inconsistencies between form, documents or interview", where: "All missions", means: "Dates, salaries or job titles didn't match.", fix: "Recheck every detail against the form before submitting; practise interview answers that match the file.", weight: 2 },
];

export function RefusalDecoder({ whatsapp }: { whatsapp: string }) {
  const [on, setOn] = useState<string[]>([]);
  const picked = REASONS.filter((r) => on.includes(r.id)).sort((a, b) => b.weight - a.weight);
  const total = picked.reduce((s, r) => s + r.weight, 0);
  const wait = total >= 6 || on.includes("docs") || on.includes("previous") ? "Wait 3–6 months and fix the underlying issue first" : total >= 3 ? "Re-apply once the fixes below are in place (usually 4–8 weeks)" : "You can usually re-apply soon with a corrected file";
  return (
    <div className="tool glass">
      <p className="small muted">Tick every reason printed on your refusal letter:</p>
      <div className="checks">
        {REASONS.map((r) => (
          <label key={r.id} className={on.includes(r.id) ? "on" : ""}>
            <input type="checkbox" checked={on.includes(r.id)} onChange={() => setOn((x) => (x.includes(r.id) ? x.filter((y) => y !== r.id) : [...x, r.id]))} />
            <span><b>{r.label}</b><small>{r.where}</small></span>
          </label>
        ))}
      </div>
      {picked.length > 0 && (
        <div className={`result r-${total >= 6 ? "bad" : total >= 3 ? "warn" : "ok"}`}>
          <h3 className="mt0">Your re-application plan</h3>
          <p><b>Timing:</b> {wait}.</p>
          <ol className="plan">
            {picked.map((r) => <li key={r.id}><b>{r.label}</b><span>{r.means} <em>Fix:</em> {r.fix}</span></li>)}
          </ol>
          <a className="btn btn-wa" href={wa(whatsapp, `Hi, my visa was refused. Reasons: ${picked.map((r) => r.label).join("; ")}. Can you review my refusal letter?`)}>Get my refusal letter reviewed</a>
        </div>
      )}
    </div>
  );
}

/* ── 4. Schengen 90/180 calculator ─────────── */
const DAY = 86400000;
const parse = (s: string) => (s ? Math.floor(Date.parse(s + "T00:00:00Z") / DAY) : NaN);
const fmt = (d: number) => new Date(d * DAY).toISOString().slice(0, 10);

export function SchengenCalculator() {
  const [trips, setTrips] = useState<{ a: string; b: string }[]>([{ a: "", b: "" }]);
  const [check, setCheck] = useState("");
  const days = useMemo(() => {
    const set = new Set<number>();
    for (const t of trips) { const a = parse(t.a), b = parse(t.b); if (!isNaN(a) && !isNaN(b) && b >= a) for (let d = a; d <= b; d++) set.add(d); }
    return set;
  }, [trips]);
  const ref = parse(check) || (days.size ? Math.max(...days) : NaN);
  const used = isNaN(ref) ? 0 : [...days].filter((d) => d > ref - 180 && d <= ref).length;
  // longest stay possible if entering on `check`
  const maxStay = useMemo(() => {
    const start = parse(check); if (isNaN(start)) return null;
    let n = 0;
    while (n < 90) {
      const day = start + n, s = new Set(days); for (let k = start; k <= day; k++) s.add(k);
      const inWin = [...s].filter((d) => d > day - 180 && d <= day).length;
      if (inWin > 90) break; n++;
    }
    return n;
  }, [check, days]);
  return (
    <div className="tool glass">
      <p className="small muted">Add every past or planned stay in the Schengen area (entry and exit dates both count):</p>
      {trips.map((t, i) => (
        <div className="trip" key={i}>
          <label>Entry<input type="date" className="field" value={t.a} onChange={(e) => setTrips((x) => x.map((y, k) => (k === i ? { ...y, a: e.target.value } : y)))} /></label>
          <label>Exit<input type="date" className="field" value={t.b} onChange={(e) => setTrips((x) => x.map((y, k) => (k === i ? { ...y, b: e.target.value } : y)))} /></label>
          {trips.length > 1 && <button type="button" className="icon-x" onClick={() => setTrips((x) => x.filter((_, k) => k !== i))} aria-label="Remove trip">×</button>}
        </div>
      ))}
      <button type="button" className="btn btn-ghost btn-sm" onClick={() => setTrips((x) => [...x, { a: "", b: "" }])}>+ Add another stay</button>
      <label className="small muted" style={{ display: "block", marginTop: 16 }}>Next planned entry date (optional)<input type="date" className="field" value={check} onChange={(e) => setCheck(e.target.value)} /></label>
      {days.size > 0 && (
        <div className={`result r-${used > 90 ? "bad" : used > 75 ? "warn" : "good"}`}>
          <dl className="kv">
            <dt>Days used in the 180 days up to {isNaN(ref) ? "—" : fmt(ref)}</dt><dd><b>{used}</b> of 90</dd>
            <dt>Days remaining on that date</dt><dd><b>{Math.max(0, 90 - used)}</b></dd>
            {maxStay !== null && <><dt>Longest stay if you enter on {check}</dt><dd><b>{maxStay} days</b>{maxStay > 0 ? ` (leave by ${fmt(parse(check) + maxStay - 1)})` : ""}</dd></>}
          </dl>
          {used > 90 && <p className="mb0"><b>Overstay:</b> these dates exceed 90 days in a 180-day window.</p>}
          <p className="small muted mb0">A planning aid only. Your visa's own validity and "duration of stay" also apply.</p>
        </div>
      )}
    </div>
  );
}

/* ── 5. Trip & visa cost calculator ─────────── */
export function VisaCostTool({ list, prices, whatsapp }: { list: LiteCountry[]; prices: Prices; whatsapp: string }) {
  const [slug, setSlug] = useState("malaysia");
  const [pkg, setPkg] = useState<"basic" | "standard" | "premium">("standard");
  const [adults, setAdults] = useState(1);
  const [kids, setKids] = useState(0);
  const c = list.find((x) => x.slug === slug);
  const p = c ? { ...prices[c.tier], ...c.price } : null;
  const people = adults + kids;
  const official = c ? c.feePKR * people : 0;
  const service = p ? p[pkg] * adults + Math.round(p[pkg] * 0.6) * kids : 0;
  return (
    <div className="tool glass calc">
      <CountrySelect list={list.filter((x) => !x.advisory)} value={slug} onChange={setSlug} />
      <div className="row3">
        <label>Package<select className="field" value={pkg} onChange={(e) => setPkg(e.target.value as typeof pkg)}><option value="basic">Basic</option><option value="standard">Standard</option><option value="premium">Premium</option></select></label>
        <label>Adults<input className="field" type="number" min={1} max={12} value={adults} onChange={(e) => setAdults(Math.max(1, +e.target.value || 1))} /></label>
        <label>Children<input className="field" type="number" min={0} max={12} value={kids} onChange={(e) => setKids(Math.max(0, +e.target.value || 0))} /></label>
      </div>
      {c && p && (
        <div className="result r-ok">
          <dl className="kv">
            <dt>Official {c.name} fees ({people} {people > 1 ? "people" : "person"})</dt><dd>{c.feePKR ? `≈ ${pkr(official)}` : c.fee === "Free" ? "Free" : "Confirmed when you apply"}</dd>
            <dt>Our {pkg} service</dt><dd>{pkr(service)}</dd>
            <dt>Estimated total</dt><dd><b>{c.feePKR || c.fee === "Free" ? pkr(official + service) : `${pkr(service)} + official fee`}</b></dd>
          </dl>
          <p className="small muted">Children are charged at 60% of our adult fee. Official fees use indicative exchange rates.</p>
          <a className="btn btn-wa" href={wa(whatsapp, `Hi, please confirm a quote: ${c.name}, ${pkg} package, ${adults} adult(s), ${kids} child(ren).`)}>Get an exact quote</a>
        </div>
      )}
    </div>
  );
}
