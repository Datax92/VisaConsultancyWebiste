"use client";
// Extra free tools: bank-balance calculator, document checklist builder, visa timeline planner, currency converter.
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Icon } from "./Icon";
import type { LiteCountry } from "./tools";

const pkr = (n: number) => `PKR ${Math.round(n).toLocaleString("en-US")}`;
const ONLINE = ["evisa", "eta", "voa", "visafree"];

function CountryPick({ list, value, onChange, label = "Destination" }: { list: LiteCountry[]; value: string; onChange: (s: string) => void; label?: string }) {
  const c = list.find((x) => x.slug === value);
  return (
    <label className="t2-field">
      <span>{label}</span>
      <div className="t2-country">
        {c && <img src={`/flags/w40/${c.code}.png`} alt="" width={22} height={15} />}
        <select className="field" value={value} onChange={(e) => onChange(e.target.value)} aria-label={label}>
          {list.map((x) => <option key={x.slug} value={x.slug}>{x.name}</option>)}
        </select>
      </div>
    </label>
  );
}
function Seg<T extends string>({ value, onChange, opts }: { value: T; onChange: (v: T) => void; opts: [T, string][] }) {
  return (
    <div className="t2-seg" role="radiogroup">
      {opts.map(([v, l]) => <button type="button" key={v} role="radio" aria-checked={value === v} className={value === v ? "on" : ""} onClick={() => onChange(v)}>{l}</button>)}
    </div>
  );
}
function Stepper({ value, onChange, min = 0, max = 12, label }: { value: number; onChange: (n: number) => void; min?: number; max?: number; label: string }) {
  return (
    <label className="t2-field">
      <span>{label}</span>
      <div className="t2-step">
        <button type="button" onClick={() => onChange(Math.max(min, value - 1))} aria-label={`Fewer ${label}`}>−</button>
        <b>{value}</b>
        <button type="button" onClick={() => onChange(Math.min(max, value + 1))} aria-label={`More ${label}`}>+</button>
      </div>
    </label>
  );
}

/* ── Bank balance calculator ─────────────────── */
// Indicative daily spend per adult (PKR) by region and travel style, and return economy airfare per person.
const DAILY: Record<string, [number, number, number]> = {
  schengen: [22000, 32000, 48000], europe: [24000, 36000, 55000], americas: [24000, 36000, 55000], oceania: [22000, 33000, 50000],
  gulf: [14000, 22000, 36000], "middle-east": [10000, 16000, 26000], "east-asia": [16000, 25000, 40000],
  "southeast-asia": [8000, 13000, 22000], "south-asia": [6000, 10000, 17000], "central-asia": [8000, 12000, 20000], africa: [10000, 16000, 27000],
};
const FARE: Record<string, number> = {
  schengen: 230000, europe: 250000, americas: 380000, oceania: 330000, gulf: 85000, "middle-east": 120000,
  "east-asia": 200000, "southeast-asia": 130000, "south-asia": 90000, "central-asia": 110000, africa: 210000,
};
export function FundsCalculator({ list, whatsapp }: { list: LiteCountry[]; whatsapp: string }) {
  const [slug, setSlug] = useState("italy");
  const [days, setDays] = useState(10);
  const [adults, setAdults] = useState(1);
  const [kids, setKids] = useState(0);
  const [style, setStyle] = useState<"0" | "1" | "2">("1");
  const c = list.find((x) => x.slug === slug) ?? list[0];
  const daily = (DAILY[c.region] ?? DAILY.africa)[+style];
  const people = adults + kids * 0.6;
  const stay = daily * days * people;
  const fares = (FARE[c.region] ?? 150000) * (adults + kids * 0.8);
  const visa = c.feePKR * (adults + kids);
  const ins = ONLINE.includes(c.route) && c.region !== "schengen" ? 0 : 3500 * days ** 0.5 * (adults + kids);
  const trip = stay + fares + visa + ins;
  const buffer = trip * 0.4;
  const recommended = Math.ceil((trip + buffer) / 50000) * 50000;
  const rows: [string, number, string][] = [
    ["Hotels, food & local travel", stay, "#3b82f6"], ["Return flights", fares, "#a855f7"], ["Official visa fees", visa, "#f59e0b"],
    ["Travel insurance", ins, "#06b6d4"], ["Safety margin (40%)", buffer, "#22c55e"],
  ];
  return (
    <div className="t2 glass">
      <div className="t2-grid">
        <CountryPick list={list.filter((x) => !x.advisory)} value={slug} onChange={setSlug} />
        <label className="t2-field"><span>Trip length: <b>{days} days</b></span>
          <input type="range" min={3} max={90} value={days} onChange={(e) => setDays(+e.target.value)} className="t2-range" />
        </label>
        <Stepper label="Adults" value={adults} onChange={setAdults} min={1} />
        <Stepper label="Children" value={kids} onChange={setKids} />
        <label className="t2-field t2-wide"><span>Travel style</span><Seg value={style} onChange={setStyle} opts={[["0", "Budget"], ["1", "Comfortable"], ["2", "Premium"]]} /></label>
      </div>
      <div className="t2-out">
        <div className="t2-big">
          <small>Recommended closing balance</small>
          <b>{pkr(recommended)}</b>
          <span>Keep a steady average near this for 3–6 months before applying.</span>
        </div>
        <div className="t2-stack">{rows.map(([l, v, col]) => <span key={l} style={{ flex: Math.max(v, 1), background: col }} title={`${l}: ${pkr(v)}`} />)}</div>
        <dl className="t2-rows">
          {rows.map(([l, v, col]) => <div key={l}><dt><i style={{ background: col }} />{l}</dt><dd>{pkr(v)}</dd></div>)}
        </dl>
        <p className="small muted mb0">Indicative 2026-27 costs for {c.name}. Embassies look at the whole 6-month statement, not just the closing figure: regular income and no unexplained deposits matter as much as the number.</p>
        <div className="btn-row">
          <a className="btn btn-wa" href={`${whatsapp}?text=${encodeURIComponent(`Hi, I'm planning ${days} days in ${c.name} for ${adults} adult(s) and ${kids} child(ren). Is ${pkr(recommended)} enough for the bank statement?`)}`}>Check my statement on WhatsApp</a>
          <Link className="btn btn-ghost" href={c.href}>{c.name} requirements</Link>
        </div>
      </div>
    </div>
  );
}

/* ── Document checklist builder ─────────────────── */
type Prof = "employed" | "business" | "gov" | "student" | "retired" | "homemaker" | "minor";
export function ChecklistBuilder({ list, whatsapp }: { list: (LiteCountry & { extraDocs?: string[] })[]; whatsapp: string }) {
  const [slug, setSlug] = useState("malaysia");
  const [prof, setProf] = useState<Prof>("employed");
  const [purpose, setPurpose] = useState<"tour" | "family" | "biz">("tour");
  const [done, setDone] = useState<Record<string, boolean>>({});
  const c = list.find((x) => x.slug === slug) ?? list[0];
  const key = `vc-check-${slug}-${prof}-${purpose}`;
  useEffect(() => { try { setDone(JSON.parse(localStorage.getItem(key) || "{}")); } catch { setDone({}); } }, [key]);
  const toggle = (d: string) => setDone((m) => { const n = { ...m, [d]: !m[d] }; try { localStorage.setItem(key, JSON.stringify(n)); } catch {} return n; });

  const groups = useMemo(() => {
    const online = ONLINE.includes(c.route);
    const sch = c.region === "schengen";
    const g: [string, string, string[]][] = [];
    g.push(["Identity", "user", [
      "Passport valid 6+ months beyond return, with 2 blank pages", "Copy of passport bio page", "CNIC (front & back)",
      online ? "Digital photo, white background" : "2 recent photos, 35×45 mm, white background", ...(online ? [] : ["Old passports, if any"]),
    ]]);
    g.push(["Application", "checklist", [
      online ? `Online application on the official ${c.name} portal` : `${c.name} visa application form, signed`,
      ...(online ? [] : ["Cover letter: purpose, dates, who pays, why you'll return", "Appointment confirmation" + (c.route === "vfs" ? " (visa centre)" : "")]),
      `Visa fee: ${c.fee}`,
    ]]);
    const fin = ["Bank statement, last 6 months, stamped", ...(online ? [] : ["Bank maintenance certificate"])];
    const byProf: Record<Prof, string[]> = {
      employed: ["Employer letter: designation, salary, joining date, approved leave", "Last 3 payslips"],
      business: ["Business registration / NTN certificate", "Chamber of Commerce certificate", "Business bank statement (6 months)"],
      gov: ["NOC from your department", "Service card copy", "Last 3 pay slips"],
      student: ["Enrolment letter / student card", "Leave letter from institution", "Sponsor's bank statement and income proof", "FRC to prove relationship"],
      retired: ["Pension book or pension statement", "Proof of property or other income"],
      homemaker: ["Spouse's employment or business documents", "Spouse's bank statement", "Nikah nama / MRC"],
      minor: ["B-Form and FRC", "Parents' CNIC copies", "Consent letter from any parent not travelling", "School leave letter"],
    };
    g.push(["Money & work", "wallet", [...fin, ...(online ? [] : ["FBR tax returns (last 2 years)"]), ...byProf[prof]]]);
    const trip = ["Return flight reservation", purpose === "family" ? "Invitation letter from your relative + their ID / residence permit" : "Hotel booking for every night"];
    if (purpose === "biz") trip.push(`Invitation from the ${c.name} company`, "Your company letter on letterhead");
    if (!online) trip.push("Day-by-day itinerary");
    trip.push(sch ? "Travel medical insurance: EUR 30,000 cover, all Schengen states" : "Travel insurance (recommended)");
    g.push(["Trip", "plane", trip]);
    const extra = [...(c.extraDocs ?? []), "NIMS polio vaccination certificate (checked at departure)"];
    g.push([`${c.name} specifics`, "pin", extra]);
    return g;
  }, [c, prof, purpose]);

  const all = groups.flatMap((g) => g[2]);
  const n = all.filter((d) => done[d]).length;
  const text = [`My ${c.name} visa checklist (${n}/${all.length} ready):`, ...groups.flatMap(([h, , ds]) => [`\n${h}:`, ...ds.map((d) => `${done[d] ? "✅" : "⬜"} ${d}`)])].join("\n");
  return (
    <div className="t2 glass">
      <div className="t2-grid">
        <CountryPick list={list.filter((x) => !x.advisory)} value={slug} onChange={setSlug} />
        <label className="t2-field"><span>Purpose</span><Seg value={purpose} onChange={setPurpose} opts={[["tour", "Tourism"], ["family", "Family"], ["biz", "Business"]]} /></label>
        <label className="t2-field t2-wide"><span>You are</span>
          <Seg value={prof} onChange={setProf} opts={[["employed", "Employed"], ["business", "Business"], ["gov", "Govt."], ["student", "Student"], ["retired", "Retired"], ["homemaker", "Homemaker"], ["minor", "Child"]]} />
        </label>
      </div>
      <div className="t2-progress"><div><b>{n}</b> of {all.length} ready</div><div className="t2-pbar"><span style={{ width: `${(n / all.length) * 100}%` }} /></div></div>
      <div className="t2-groups">
        {groups.map(([h, ic, ds]) => (
          <div key={h} className="t2-group">
            <h2 className="t2-h4"><Icon name={ic} size={16} /> {h}</h2>
            {ds.map((d) => (
              <label key={d} className={`t2-check ${done[d] ? "on" : ""}`}>
                <input type="checkbox" checked={!!done[d]} onChange={() => toggle(d)} />
                <span className="box">{done[d] && <Icon name="check" size={12} />}</span>
                <span>{d}</span>
              </label>
            ))}
          </div>
        ))}
      </div>
      <div className="btn-row">
        <a className="btn btn-wa" href={`${whatsapp}?text=${encodeURIComponent(text)}`}>Send checklist on WhatsApp</a>
        <button type="button" className="btn btn-ghost" onClick={() => window.print()}><Icon name="print" size={16} /> Print</button>
        <Link className="btn btn-ghost" href={c.href}>{c.name} full guide</Link>
      </div>
      <p className="small muted mb0">Your ticks are saved in this browser. Embassies can ask for extra documents; we confirm the final list for your case.</p>
    </div>
  );
}

/* ── Visa timeline planner ─────────────────── */
const DAY = 86400000;
function maxDays(p: string) {
  const nums = [...p.matchAll(/(\d+)/g)].map((m) => +m[1]);
  if (!nums.length) return /instant|arrival|free/i.test(p) ? 1 : 15;
  const n = Math.max(...nums);
  if (/month/i.test(p)) return n * 30;
  if (/week/i.test(p)) return n * 7;
  if (/hour/i.test(p)) return Math.ceil(n / 24);
  if (/working/i.test(p)) return Math.ceil(n * 1.4);
  return n;
}
const fmtD = (t: number) => new Date(t).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
export function TimelinePlanner({ list, whatsapp }: { list: LiteCountry[]; whatsapp: string }) {
  const [slug, setSlug] = useState("italy");
  const [date, setDate] = useState("");
  const [today, setToday] = useState(0);
  useEffect(() => { const t = new Date(); t.setHours(0, 0, 0, 0); setToday(t.getTime()); setDate(new Date(t.getTime() + 75 * DAY).toISOString().slice(0, 10)); }, []);
  const c = list.find((x) => x.slug === slug) ?? list[0];
  const online = ONLINE.includes(c.route);
  const proc = maxDays(c.processing);
  const appt = online ? 0 : c.route === "vfs" ? 21 : 14;
  const prep = online ? 4 : 10;
  const buffer = online ? 3 : 7;
  const travel = date ? Date.parse(date + "T00:00:00") : 0;
  const steps = travel ? [
    { t: travel - (buffer + proc + appt + prep) * DAY, h: "Start gathering documents", d: online ? "Passport scan, photo, bookings, bank statement." : "Bank statement, letters, tax returns, bookings, insurance.", ic: "checklist" },
    ...(online ? [] : [{ t: travel - (buffer + proc + appt) * DAY, h: "Book your appointment", d: `Slots can take ~${appt} days at ${c.route === "vfs" ? "the visa centre" : "the embassy"}.`, ic: "calendar" }]),
    { t: travel - (buffer + proc) * DAY, h: online ? "Submit online application" : "Submit file" + (online ? "" : " & biometrics"), d: `Processing: ${c.processing}.`, ic: "mail" },
    { t: travel - buffer * DAY, h: "Expected decision (latest)", d: "Then buy the actual flight tickets.", ic: "check" },
    { t: travel, h: `Fly to ${c.name}`, d: "Carry copies of every document you submitted.", ic: "plane" },
  ] : [];
  const late = steps.length > 0 && steps[0].t < today;
  const startIn = steps.length ? Math.round((steps[0].t - today) / DAY) : 0;
  return (
    <div className="t2 glass">
      <div className="t2-grid">
        <CountryPick list={list.filter((x) => !x.advisory)} value={slug} onChange={setSlug} />
        <label className="t2-field"><span>Travel date</span><input type="date" className="field" value={date} min={today ? new Date(today).toISOString().slice(0, 10) : undefined} onChange={(e) => setDate(e.target.value)} /></label>
      </div>
      {steps.length > 0 && (
        <>
          <div className={`t2-alert ${late ? "bad" : startIn <= 7 ? "warn" : "good"}`}>
            <Icon name={late ? "alert" : "clock"} size={18} />
            {late ? <span><b>That date is tight.</b> Standard timing needs about {Math.round((travel - steps[0].t) / DAY)} days. Move the date, or message us: some cases can be prioritised.</span>
              : <span>{startIn <= 0 ? <b>Start today.</b> : <>Start within <b>{startIn} days</b></>} to travel comfortably on {fmtD(travel)}.</span>}
          </div>
          <ol className="t2-time">
            {steps.map((s) => (
              <li key={s.h} className={s.t < today ? "past" : ""}>
                <span className="t2-tic"><Icon name={s.ic} size={15} /></span>
                <div><small>{fmtD(s.t)}</small><b>{s.h}</b><span>{s.d}</span></div>
              </li>
            ))}
          </ol>
        </>
      )}
      <div className="btn-row">
        <a className="btn btn-wa" href={`${whatsapp}?text=${encodeURIComponent(`Hi, I want to travel to ${c.name} on ${date}. Can you help me plan the visa?`)}`}>Plan it with a consultant</a>
        <Link className="btn btn-ghost" href={c.href}>{c.name} processing details</Link>
      </div>
    </div>
  );
}

/* ── Currency converter ─────────────────── */
// Same official fees as the country pages (lib/countries.ts).
const COMMON: [string, number, string][] = [["EUR", 90, "Schengen visa"], ["GBP", 135, "UK visit visa"], ["USD", 185, "US B1/B2"], ["CAD", 185, "Canada visitor + biometrics"], ["AUD", 250, "Australia subclass 600"], ["SAR", 535, "Saudi tourist eVisa"]];
const MARGINS = [0, 2, 4] as const;
type Live = { rates: Record<string, number>; updated: string } | null;

/** Daily rates in PKR per unit, loaded once per page view; null if the feed is unavailable. */
function useLiveRates(url: string): Live {
  const [live, setLive] = useState<Live>(null);
  useEffect(() => {
    let off = false;
    fetch(url).then((r) => r.json()).then((d) => {
      if (off || d?.result !== "success" || !d.rates) return;
      const out: Record<string, number> = { PKR: 1 };
      for (const [k, v] of Object.entries(d.rates as Record<string, number>)) if (v > 0) out[k] = 1 / v;
      setLive({ rates: out, updated: new Date(d.time_last_update_unix * 1000).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) });
    }).catch(() => {});
    return () => { off = true; };
  }, [url]);
  return live;
}

export function CurrencyConverter({ rates, names, liveUrl, credit, from: from0 = "EUR", to: to0 = "PKR", amount = "90", builtInLabel = "December 2026", showCommon = true }: {
  rates: Record<string, number>; names: Record<string, string>; liveUrl: string; credit: { label: string; url: string };
  from?: string; to?: string; amount?: string; builtInLabel?: string; showCommon?: boolean;
}) {
  const live = useLiveRates(liveUrl);
  const all = useMemo(() => ({ PKR: 1, ...rates, ...(live?.rates ?? {}) }) as Record<string, number>, [rates, live]);
  const curs = useMemo(() => Object.keys(names).filter((k) => all[k]).sort((a, b) => (a === "PKR" ? -1 : b === "PKR" ? 1 : a.localeCompare(b))), [names, all]);
  const [from, setFrom] = useState(from0);
  const [to, setTo] = useState(to0);
  const [amt, setAmt] = useState(amount);
  const [margin, setMargin] = useState<number>(0);
  const n = parseFloat(amt.replace(/,/g, "")) || 0;
  const rate = (all[from] ?? 0) / (all[to] || 1); // 1 FROM = rate TO
  const out = n * rate * (1 + margin / 100);
  const dp = (v: number) => (v === 0 ? 0 : v < 1 ? 4 : v < 100 ? 2 : 0);
  const fmt = (v: number, c: string) => `${c} ${v.toLocaleString("en-US", { maximumFractionDigits: dp(v) })}`;
  const steps = [1, 10, 50, 100, 500, 1000];
  const pick = (label: string, value: string, set: (v: string) => void) => (
    <label className="t2-field"><span>{label}</span>
      <select className="field" value={value} onChange={(e) => set(e.target.value)} aria-label={label}>
        {curs.map((c) => <option key={c} value={c}>{c} · {names[c]}</option>)}
      </select>
    </label>
  );
  return (
    <div className="t2 glass">
      <div className="t2-conv t2-conv4">
        <label className="t2-field"><span>Amount</span>
          <input className="field t2-amt" inputMode="decimal" value={amt} onChange={(e) => setAmt(e.target.value)} aria-label="Amount" />
        </label>
        {pick("From", from, setFrom)}
        <button type="button" className="t2-swap" onClick={() => { setFrom(to); setTo(from); }} aria-label="Swap currencies"><Icon name="exchange" size={18} /></button>
        {pick("To", to, setTo)}
      </div>
      <div className="t2-margin" role="radiogroup" aria-label="Bank or card margin">
        <span>Add bank / card margin:</span>
        {MARGINS.map((m) => <button type="button" key={m} role="radio" aria-checked={margin === m} className={margin === m ? "on" : ""} onClick={() => setMargin(m)}>{m === 0 ? "None" : `+${m}%`}</button>)}
      </div>
      <div className="t2-big" aria-live="polite">
        <small>{fmt(n, from)} is about</small>
        <b>{fmt(out, to)}</b>
        <span>
          1 {from} = {rate.toLocaleString("en-US", { maximumFractionDigits: dp(rate) || 2 })} {to}
          {live ? <> · live rate, updated {live.updated} · <a href={credit.url} target="_blank" rel="noopener">{credit.label}</a></> : <> · indicative rate ({builtInLabel})</>}
          {margin ? ` · includes ${margin}% margin` : ""}. Visa centres and banks use their own rate.
        </span>
      </div>
      <div className="tbl-wrap">
        <table className="tbl">
          <thead><tr><th>{from}</th><th>{to}</th><th>{to}</th><th>{from}</th></tr></thead>
          <tbody>{steps.map((s) => (
            <tr key={s}><td>{fmt(s, from)}</td><td>{fmt(s * rate, to)}</td><td>{fmt(s, to)}</td><td>{fmt(s / (rate || 1), from)}</td></tr>
          ))}</tbody>
        </table>
      </div>
      {showCommon && (<>
        <h2 className="t2-h">Common visa fees in rupees</h2>
        <div className="t2-chips">
          {COMMON.filter(([c]) => all[c]).map(([c, a, l]) => (
            <button type="button" key={l} onClick={() => { setFrom(c); setTo("PKR"); setAmt(String(a)); }}>
              <b>{l}</b><span>{c} {a} ≈ {pkr(a * all[c])}</span>
            </button>
          ))}
        </div>
      </>)}
    </div>
  );
}
