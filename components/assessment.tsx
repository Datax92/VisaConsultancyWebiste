"use client";
// 7-step visa profile assessment. Runs fully in the browser; answers are kept in localStorage only.
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Icon } from "./Icon";

type Opt = { v: string; label: string; hint?: string; pts: number };
type Q = { id: string; label: string; help?: string; cat: Cat; opts: Opt[]; multi?: boolean; cols?: 2 | 3 | 4 };
type Cat = "money" | "work" | "travel" | "ties" | "fit";

const CATS: Record<Cat, { name: string; color: string; icon: string; max: number }> = {
  money: { name: "Finances", color: "#22c55e", icon: "wallet", max: 30 },
  work: { name: "Job & tax record", color: "#3b82f6", icon: "briefcase", max: 20 },
  travel: { name: "Travel history", color: "#a855f7", icon: "plane", max: 20 },
  ties: { name: "Ties to Pakistan", color: "#f59e0b", icon: "home", max: 20 },
  fit: { name: "Trip & profile fit", color: "#06b6d4", icon: "user", max: 10 },
};

const DEST: Record<string, { name: string; bar: number; eg: [string, string][] }> = {
  easy: { name: "eVisa & arrival-visa countries", bar: 35, eg: [["Azerbaijan", "/countries/azerbaijan-visit-visa-from-pakistan"], ["Sri Lanka", "/countries/sri-lanka-visit-visa-from-pakistan"], ["Malaysia", "/countries/malaysia-visit-visa-from-pakistan"], ["Kenya", "/countries/kenya-visit-visa-from-pakistan"]] },
  mid: { name: "Türkiye, Gulf & Asia sticker visas", bar: 50, eg: [["Türkiye", "/countries/turkey-visit-visa-from-pakistan"], ["Thailand", "/countries/thailand-visit-visa-from-pakistan"], ["UAE", "/countries/dubai-uae-visit-visa-from-pakistan"], ["China", "/countries/china-visit-visa-from-pakistan"]] },
  high: { name: "Schengen, UK, Japan & Korea", bar: 64, eg: [["Italy", "/countries/italy-visa-from-pakistan"], ["Spain", "/countries/spain-visa-from-pakistan"], ["United Kingdom", "/countries/united-kingdom-visit-visa-from-pakistan"], ["Japan", "/countries/japan-visit-visa-from-pakistan"]] },
  top: { name: "USA, Canada, Australia & NZ", bar: 72, eg: [["USA", "/countries/united-states-visit-visa-from-pakistan"], ["Canada", "/countries/canada-visit-visa-from-pakistan"], ["Australia", "/countries/australia-visit-visa-from-pakistan"], ["New Zealand", "/countries/new-zealand-visit-visa-from-pakistan"]] },
};

const STEPS: { title: string; sub: string; icon: string; qs: Q[] }[] = [
  {
    title: "About you", sub: "Basic details officers see first", icon: "user", qs: [
      { id: "age", label: "Your age", cat: "fit", cols: 4, opts: [{ v: "a1", label: "18–25", pts: 1 }, { v: "a2", label: "26–35", pts: 3 }, { v: "a3", label: "36–55", pts: 4 }, { v: "a4", label: "56+", pts: 3 }] },
      { id: "family", label: "Marital status", cat: "ties", cols: 3, opts: [{ v: "single", label: "Single", pts: 1 }, { v: "married", label: "Married", pts: 4 }, { v: "kids", label: "Married with children", pts: 6 }] },
    ],
  },
  {
    title: "Your trip", sub: "Where, why and for how long", icon: "plane", qs: [
      { id: "dest", label: "Where do you want to go?", cat: "fit", cols: 2, opts: [{ v: "easy", label: "eVisa / arrival visa", hint: "Azerbaijan, Malaysia, Sri Lanka…", pts: 3 }, { v: "mid", label: "Türkiye, Gulf, Asia", hint: "Sticker visas", pts: 3 }, { v: "high", label: "Schengen, UK, Japan", hint: "Full file + biometrics", pts: 3 }, { v: "top", label: "USA, Canada, Australia", hint: "Interview / heavy file", pts: 3 }] },
      { id: "purpose", label: "Purpose of the trip", cat: "fit", cols: 3, opts: [{ v: "tour", label: "Tourism", pts: 2 }, { v: "family", label: "Visiting family", pts: 2 }, { v: "biz", label: "Business / event", pts: 3 }] },
      { id: "length", label: "Length of stay", cat: "fit", cols: 4, opts: [{ v: "l1", label: "Up to 7 days", pts: 2 }, { v: "l2", label: "8–15 days", pts: 2 }, { v: "l3", label: "16–30 days", pts: 1 }, { v: "l4", label: "Over 30 days", pts: 0 }] },
    ],
  },
  {
    title: "Work & tax", sub: "Your reason to come back", icon: "briefcase", qs: [
      { id: "job", label: "What do you do?", cat: "work", cols: 2, opts: [{ v: "salaried", label: "Salaried, permanent job", pts: 9 }, { v: "gov", label: "Government employee", pts: 10 }, { v: "biz", label: "Business owner", pts: 9 }, { v: "free", label: "Freelancer / remote work", pts: 6 }, { v: "student", label: "Student", pts: 4 }, { v: "retired", label: "Retired / pensioner", pts: 6 }, { v: "home", label: "Homemaker (spouse sponsors)", pts: 4 }, { v: "none", label: "No regular income", pts: 0 }] },
      { id: "tenure", label: "How long in this job or business?", cat: "work", cols: 4, opts: [{ v: "t0", label: "Under 6 months", pts: 0 }, { v: "t1", label: "6–12 months", pts: 2 }, { v: "t2", label: "1–3 years", pts: 4 }, { v: "t3", label: "3+ years", pts: 5 }] },
      { id: "tax", label: "Are you on the FBR active taxpayer list?", cat: "work", cols: 3, opts: [{ v: "yes", label: "Yes, filer", pts: 5 }, { v: "unsure", label: "Not sure", pts: 1 }, { v: "no", label: "Non-filer", pts: 0 }] },
    ],
  },
  {
    title: "Money", sub: "What your bank statement shows", icon: "wallet", qs: [
      { id: "income", label: "Monthly income credited to your account", cat: "money", cols: 4, opts: [{ v: "i0", label: "Under 80k", pts: 1 }, { v: "i1", label: "80k – 200k", pts: 4 }, { v: "i2", label: "200k – 400k", pts: 7 }, { v: "i3", label: "Over 400k", pts: 9 }] },
      { id: "balance", label: "Average balance over the last 6 months", cat: "money", cols: 4, opts: [{ v: "b0", label: "Under 500k", pts: 1 }, { v: "b1", label: "500k – 1.5M", pts: 5 }, { v: "b2", label: "1.5M – 3M", pts: 9 }, { v: "b3", label: "Over 3M", pts: 12 }] },
      { id: "deposit", label: "Any large deposit in the last 2 months?", help: "Sudden deposits without a clear source are a top refusal reason.", cat: "money", cols: 3, opts: [{ v: "no", label: "No", pts: 5 }, { v: "explained", label: "Yes, with proof of source", pts: 3 }, { v: "yes", label: "Yes, hard to explain", pts: 0 }] },
      { id: "payer", label: "Who is paying for the trip?", cat: "money", cols: 3, opts: [{ v: "self", label: "Me", pts: 4 }, { v: "family", label: "Close family", pts: 2 }, { v: "other", label: "Friend / other", pts: 0 }] },
    ],
  },
  {
    title: "Travel history", sub: "Where your passport has been", icon: "globe", qs: [
      { id: "history", label: "Countries visited in the last 5 years (tick all)", cat: "travel", multi: true, cols: 3, opts: [{ v: "gulf", label: "Gulf / Umrah", pts: 3 }, { v: "asia", label: "Malaysia, Thailand, Türkiye…", pts: 5 }, { v: "schengen", label: "Schengen", pts: 8 }, { v: "uk", label: "United Kingdom", pts: 8 }, { v: "usa", label: "USA / Canada / Australia", pts: 10 }, { v: "none", label: "Never travelled", pts: 0 }] },
      { id: "refusal", label: "Any visa refusals?", cat: "travel", cols: 2, opts: [{ v: "never", label: "Never refused", pts: 6 }, { v: "old", label: "Once, over 2 years ago", pts: 3 }, { v: "recent", label: "In the last 2 years", pts: 1 }, { v: "many", label: "More than once", pts: 0 }] },
      { id: "overstay", label: "Have you ever overstayed a visa?", cat: "travel", cols: 2, opts: [{ v: "no", label: "Never", pts: 4 }, { v: "yes", label: "Yes", pts: -8 }] },
    ],
  },
  {
    title: "Ties to Pakistan", sub: "What brings you home", icon: "home", qs: [
      { id: "ties", label: "Which of these can you document? (tick all)", cat: "ties", multi: true, cols: 2, opts: [{ v: "property", label: "Property in your name", pts: 4 }, { v: "kidsstay", label: "Spouse / children staying here", pts: 4 }, { v: "leave", label: "Approved leave or NOC", pts: 3 }, { v: "parents", label: "Dependent parents", pts: 2 }, { v: "study", label: "Ongoing studies / exams", pts: 1 }] },
    ],
  },
];
const ALL_QS = STEPS.flatMap((s) => s.qs);
type Ans = Record<string, string[]>;
const KEY = "vc-assessment-v2";

function score(ans: Ans) {
  const raw: Record<Cat, number> = { money: 0, work: 0, travel: 0, ties: 0, fit: 0 };
  const max: Record<Cat, number> = { money: 0, work: 0, travel: 0, ties: 0, fit: 0 };
  for (const q of ALL_QS) {
    const sel = ans[q.id] ?? [];
    const pts = q.opts.filter((o) => sel.includes(o.v)).map((o) => o.pts);
    const top = q.opts.map((o) => o.pts).filter((p) => p > 0);
    if (q.multi) {
      const best = [...top].sort((a, b) => b - a).slice(0, 2).reduce((s, p) => s + p, 0);
      raw[q.cat] += Math.min(best, pts.sort((a, b) => b - a).slice(0, 2).reduce((s, p) => s + p, 0));
      max[q.cat] += best;
    } else {
      raw[q.cat] += pts[0] ?? 0;
      max[q.cat] += Math.max(...top);
    }
  }
  const cats = (Object.keys(CATS) as Cat[]).map((k) => ({ k, ...CATS[k], pct: Math.max(0, Math.min(1, raw[k] / (max[k] || 1))) }));
  const total = Math.round(cats.reduce((s, c) => s + c.pct * c.max, 0));
  return { cats, total };
}

const FIX: Record<string, string> = {
  "income:i0": "Income evidence is thin. Add a salary certificate, rental income or a sponsor's statement.",
  "balance:b0": "Build the balance steadily over 3–6 months; a flat, healthy balance beats a last-minute top-up.",
  "deposit:yes": "Don't apply right after an unexplained deposit. Wait, or document the source (sale deed, gift deed, profit).",
  "deposit:explained": "Attach the proof of every large deposit (sale agreement, gift deed, business invoice).",
  "payer:other": "Visas sponsored by a friend are weak. Pay yourself, or use a close relative with full documents.",
  "tax:no": "Become an FBR filer: it is cheap, and a tax record is one of the strongest ties you can show.",
  "tax:unsure": "Check your status on the FBR Active Taxpayer List before you apply.",
  "tenure:t0": "Under 6 months in a job is a red flag; wait if you can, or add a strong employer letter.",
  "job:none": "Without income, apply as a dependant of a sponsoring spouse or parent, with their documents.",
  "refusal:recent": "After a recent refusal, fix the exact reason on the letter before re-applying.",
  "refusal:many": "Several refusals: start with easier destinations and get the refusal letters reviewed.",
  "overstay:yes": "An overstay outweighs most strengths. Explain it honestly and start with eVisa countries.",
  "length:l4": "Shorten the trip. Long stays raise doubts about your job and return.",
  "history:none": "Build travel history first: one or two eVisa trips make later applications much stronger.",
  "age:a1": "Young single applicants need extra ties: enrolment, job letter, parents' documents.",
  "family:single": "As a single applicant, document every tie: job, studies, property, parents.",
};
const STRONG: Record<string, string> = {
  "tax:yes": "Active FBR taxpayer", "job:gov": "Government job", "tenure:t3": "3+ years in the same job or business",
  "balance:b3": "Strong 6-month balance", "balance:b2": "Healthy 6-month balance", "income:i3": "High regular income",
  "refusal:never": "No refusals", "family:kids": "Family staying in Pakistan", "history:usa": "USA / Canada / Australia travel",
  "history:uk": "UK travel", "history:schengen": "Schengen travel", "ties:property": "Property in Pakistan", "deposit:no": "Clean statement, no sudden deposits",
};

export function ProfileAssessment({ whatsapp }: { whatsapp: string }) {
  const [step, setStep] = useState(0);
  const [ans, setAns] = useState<Ans>({});
  const [name, setName] = useState("");
  useEffect(() => {
    try { const s = JSON.parse(localStorage.getItem(KEY) || "null"); if (s) { setAns(s.ans || {}); setName(s.name || ""); } } catch {}
  }, []);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify({ ans, name })); } catch {} }, [ans, name]);

  const done = step >= STEPS.length;
  const cur = STEPS[Math.min(step, STEPS.length - 1)];
  const stepOk = done || cur.qs.every((q) => (ans[q.id]?.length ?? 0) > 0);
  const { cats, total } = useMemo(() => score(ans), [ans]);
  const answered = ALL_QS.filter((q) => ans[q.id]?.length).length;
  const pct = Math.round(((done ? STEPS.length : step) / STEPS.length) * 100);

  const pick = (q: Q, v: string) =>
    setAns((a) => {
      const cur = a[q.id] ?? [];
      if (!q.multi) return { ...a, [q.id]: [v] };
      if (v === "none") return { ...a, [q.id]: cur.includes("none") ? [] : ["none"] };
      const next = cur.filter((x) => x !== "none");
      return { ...a, [q.id]: next.includes(v) ? next.filter((x) => x !== v) : [...next, v] };
    });
  const go = (n: number) => { setStep(n); document.getElementById("pa-top")?.scrollIntoView({ behavior: "smooth", block: "start" }); };
  const reset = () => { setAns({}); setName(""); go(0); };

  const dest = DEST[ans.dest?.[0] ?? "high"];
  const gap = total - dest.bar;
  const band = gap >= 8 ? { t: "Ready to apply", c: "good", d: `Your profile clears the usual bar for ${dest.name} with room to spare. Keep every document consistent and apply.` }
    : gap >= -6 ? { t: "Close: fix a few things first", c: "warn", d: `You're near the bar for ${dest.name}. Fixing the points below before you apply can change the outcome.` }
    : { t: "Build first, apply later", c: "bad", d: `Applying for ${dest.name} now carries a real refusal risk. Strengthen your file, or start with an easier destination.` };
  const keys = Object.entries(ans).flatMap(([k, vs]) => vs.map((v) => `${k}:${v}`));
  const fixes = keys.map((k) => FIX[k]).filter(Boolean);
  const strengths = keys.map((k) => STRONG[k]).filter(Boolean);
  const easier = Object.entries(DEST).filter(([, d]) => total >= d.bar).map(([k]) => k);
  const suggest = DEST[easier[easier.length - 1] ?? "easy"];
  const summary = [
    `Hi, I did the profile assessment on VisaConsultancy.pk${name ? ` (${name})` : ""}.`,
    `Score: ${total}/100 for ${dest.name}: ${band.t}.`,
    ...cats.map((c) => `${c.name}: ${Math.round(c.pct * 100)}%`),
    ...ALL_QS.map((q) => `${q.label}: ${q.opts.filter((o) => ans[q.id]?.includes(o.v)).map((o) => o.label).join(", ") || "-"}`),
  ].join("\n");

  const R = 54, C = 2 * Math.PI * R;
  return (
    <div className="pa glass" id="pa-top">
      {/* progress */}
      <div className="pa-head">
        <div className="pa-step-label">
          <span>{done ? "Your result" : `Step ${step + 1} of ${STEPS.length}`}</span>
          <b>{done ? "Profile report" : cur.title}</b>
        </div>
        <div className="pa-live" title="Live score">
          <small>Live score</small><b>{total}</b><span>/100</span>
        </div>
      </div>
      <div className="pa-bar"><span style={{ width: `${done ? 100 : pct}%` }} /></div>
      <ol className="pa-steps">
        {STEPS.map((s, i) => (
          <li key={s.title} className={i === step ? "on" : i < step || done ? "ok" : ""}>
            <button type="button" onClick={() => go(i)} disabled={i > step && !done}>
              <span className="pa-dot">{i < step || done ? <Icon name="check" size={13} /> : <Icon name={s.icon} size={13} />}</span>
              <span className="pa-sname">{s.title}</span>
            </button>
          </li>
        ))}
        <li className={done ? "on" : ""}><button type="button" disabled={!done}><span className="pa-dot"><Icon name="chart" size={13} /></span><span className="pa-sname">Result</span></button></li>
      </ol>

      {!done ? (
        <div className="pa-body" key={step}>
          <p className="pa-sub"><Icon name={cur.icon} size={18} /> {cur.sub}</p>
          {step === 0 && (
            <p className="pa-skip small">In a hurry? <a href={`${whatsapp}?text=${encodeURIComponent("Hi, I'd like a quick visa profile check.")}`}>Skip the quiz and message a consultant</a>.</p>
          )}
          {step === 0 && (
            <label className="pa-q">
              <span className="pa-label">Your name <em>(optional, only used in your WhatsApp message)</em></span>
              <input className="field" value={name} onChange={(e) => setName(e.target.value)} placeholder="As on your passport" maxLength={60} />
            </label>
          )}
          {cur.qs.map((q) => (
            <fieldset key={q.id} className="pa-q">
              <legend className="pa-label">{q.label}{q.multi && <em> (choose any)</em>}</legend>
              {q.help && <p className="pa-help"><Icon name="alert" size={14} /> {q.help}</p>}
              <div className={`pa-opts c${q.cols ?? 2}`}>
                {q.opts.map((o) => {
                  const on = ans[q.id]?.includes(o.v);
                  return (
                    <button type="button" key={o.v} className={`pa-opt ${on ? "on" : ""}`} aria-pressed={on} onClick={() => pick(q, o.v)}>
                      <span className={`pa-tick ${q.multi ? "sq" : ""}`}>{on && <Icon name="check" size={12} />}</span>
                      <span><b>{o.label}</b>{o.hint && <small>{o.hint}</small>}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ))}
          <div className="pa-nav">
            <button type="button" className="btn btn-ghost" onClick={() => go(Math.max(0, step - 1))} disabled={step === 0}>Back</button>
            <span className="small muted">{answered}/{ALL_QS.length} answered</span>
            <button type="button" className="btn btn-primary" onClick={() => go(step + 1)} disabled={!stepOk}>
              {step === STEPS.length - 1 ? "See my result" : "Continue"} <Icon name="arrow" size={16} />
            </button>
          </div>
        </div>
      ) : (
        <div className="pa-result">
          <div className="pa-score">
            <svg viewBox="0 0 128 128" width="150" height="150" aria-hidden="true">
              <circle cx="64" cy="64" r={R} fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="12" />
              <circle cx="64" cy="64" r={R} fill="none" stroke="url(#pag)" strokeWidth="12" strokeLinecap="round" strokeDasharray={`${(total / 100) * C} ${C}`} transform="rotate(-90 64 64)" />
              <defs><linearGradient id="pag" x1="0" x2="1"><stop offset="0" stopColor="#f43f5e" /><stop offset=".5" stopColor="#f59e0b" /><stop offset="1" stopColor="#22c55e" /></linearGradient></defs>
            </svg>
            <div className="pa-score-n"><b>{total}</b><span>/100</span></div>
          </div>
          <div className="pa-verdict">
            <span className={`pa-chip ${band.c}`}>{band.t}</span>
            <h3>{name ? `${name.split(" ")[0]}, here's` : "Here's"} your profile for {dest.name}</h3>
            <p>{band.d}</p>
            <p className="small muted mb0">Typical bar for this group: about {dest.bar}/100. Yours: {total}.</p>
          </div>

          <div className="pa-cats">
            {cats.map((c) => (
              <div key={c.k} className="pa-cat">
                <span className="pa-cat-ic" style={{ background: `${c.color}22`, color: c.color }}><Icon name={c.icon} size={16} /></span>
                <div>
                  <div className="pa-cat-top"><b>{c.name}</b><span>{Math.round(c.pct * c.max)}/{c.max}</span></div>
                  <div className="pa-cat-bar"><span style={{ width: `${c.pct * 100}%`, background: c.color }} /></div>
                </div>
              </div>
            ))}
          </div>

          <div className="pa-cols">
            <div className="pa-box good">
              <h4><Icon name="check" size={16} /> Working in your favour</h4>
              {strengths.length ? <ul>{strengths.slice(0, 6).map((s) => <li key={s}>{s}</li>)}</ul> : <p className="small mb0">Nothing stands out yet. The fixes on the right are where to start.</p>}
            </div>
            <div className="pa-box warn">
              <h4><Icon name="alert" size={16} /> Fix before you apply</h4>
              {fixes.length ? <ul>{fixes.slice(0, 6).map((s) => <li key={s}>{s}</li>)}</ul> : <p className="small mb0">No major gaps. Focus on consistency across every document.</p>}
            </div>
          </div>

          <div className="pa-suggest">
            <h4><Icon name="sparkle" size={16} /> {gap >= -6 ? "Good matches for you now" : `Easier destinations to build history: ${suggest.name}`}</h4>
            <div className="pa-dests">
              {(gap >= -6 ? dest : suggest).eg.map(([n, h]) => <Link key={h} href={h}>{n} visa <Icon name="arrow" size={14} /></Link>)}
            </div>
          </div>

          <div className="pa-cta">
            <a className="btn btn-wa" href={`${whatsapp}?text=${encodeURIComponent(summary)}`}>Send my report to a consultant</a>
            <Link className="btn btn-ghost" href="/tools/document-checklist"><Icon name="checklist" size={16} /> Build my checklist</Link>
            <button type="button" className="btn btn-ghost" onClick={() => window.print()}><Icon name="print" size={16} /> Print</button>
            <button type="button" className="btn btn-ghost" onClick={reset}><Icon name="refresh" size={16} /> Start again</button>
          </div>
          <p className="small muted mb0">A guide, not a prediction: embassies decide every case individually. Your answers stay in this browser.</p>
        </div>
      )}
    </div>
  );
}
