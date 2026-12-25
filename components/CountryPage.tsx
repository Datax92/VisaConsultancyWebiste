import { countryHref } from "@/lib/routes";
import { priceFor, priceText, priceKind, includesOfficial, type Price } from "@/lib/prices";
import Link from "next/link";
import { Country, COUNTRIES, feeText, feePKR, pageSlug, REGION_LABEL, ROUTE_LABEL, lcFirst } from "@/lib/countries";
import { countryFaqs, hash } from "@/lib/faqs";
import { SITE, fmtPKR, DROPBOX, isDropbox } from "@/lib/site";
import { Crumbs, FaqList, CountryCard, Prices, CtaBand, ContactCard, NetworkCard, JsonLd, flagUrl } from "./ui";
import { CostCalculator } from "./client";
import { PAIR_CODES, pairHref, CURRENCY_NAMES } from "@/lib/currency";
import { pageLd } from "@/lib/schema";
import { schengenRatio, SCHENGEN_SOURCE } from "@/lib/europe";
import { usUkSchengen, validityStay, beforeYouFly, serpFaqs, ARRIVAL_CARD } from "@/lib/serp";
import { searchFaqs, hasConsultantPages, consultantHref } from "@/lib/consultants";
import { VisaTypes, SchengenRule, DocGroups, FeesByAge, ProcessingByType, ProTips, HowWeHelp, Summary, RegionFees } from "./CountryExtras";
import { GUIDES } from "@/lib/pages";
import { hasRequirementsPage, requirementsHref } from "@/lib/requirements";
import { VISA_STATUS, STATUS_CHECKED } from "@/lib/status";
import { articleHref } from "@/lib/routes";
import { isStrict, isAsian, STRICT_REASONS, ASIAN_REASONS, groundFor } from "@/lib/refusals";

const STRICT = ["schengen", "europe", "americas", "oceania", "east-asia"];

/** "Requirements at a glance" rows: the 8 parameters officers actually check. */
export function requirementsTable(c: Country, pkr: number | null) {
  const online = ["evisa", "eta", "sponsor"].includes(c.route);
  const onArrival = ["voa", "visafree"].includes(c.route);
  const statement = onArrival
    ? "Rarely checked in advance — carry cards and some cash; airlines and immigration may ask"
    : online
      ? "Last 3–6 months; a recent statement in your own name is usually enough"
      : "Last 6 months, stamped, plus a bank maintenance certificate (AMC) dated within 7 days";
  const passport = c.region === "schengen"
    ? "Valid 3+ months beyond the date you leave the Schengen area, issued within the last 10 years, 2 blank pages"
    : "Valid 6+ months from your arrival date, with at least 2 blank pages";
  const channel = c.route === "vfs" ? `${c.applyAt}. Fingerprints and photo taken in person.`
    : c.biometrics ? `${c.applyAt}. Biometrics taken in person.` : `${c.applyAt}. No biometrics appointment.`;
  return [
    ["Visa classification", ROUTE_LABEL[c.route]],
    ["Official government fee", `${feeText(c.fee)}${pkr ? ` (≈ ${fmtPKR(pkr)})` : ""}`],
    ["Standard processing time", c.processing],
    ["Maximum permitted stay", c.stay],
    ["Filing & biometrics channel", channel],
    ["Recommended closing balance", c.funds],
    ["Bank statement period", statement],
    ["Passport validity rule", passport],
    ["Interview", c.interview ? "Yes — usually short and in person" : "Not normally required"],
  ];
}

function steps(c: Country) {
  const portalHost = new URL(c.portal).hostname;
  switch (c.route) {
    case "evisa":
    case "eta":
      return [
        { t: "Check eligibility", d: `Confirm your passport (6+ months) and travel dates fit ${c.name}'s rules.` },
        { t: "Prepare scans", d: "Passport bio page, photo, bookings and any supporting letters as clear PDFs/JPGs." },
        { t: "Apply on the official portal", d: `Only at ${portalHost} — we can file it with you on a video call.` },
        { t: "Pay online", d: "By international-enabled debit or credit card." },
        { t: "Print the approval", d: `Typical turnaround: ${c.processing}. Carry the printout with your passport.` },
      ];
    case "voa":
    case "visafree":
      return [
        { t: "Passport check", d: "Valid 6+ months with blank pages." },
        { t: "Book stay & return", d: "Confirmed hotel and return ticket — checked at boarding and on arrival." },
        { t: "Funds ready", d: `Carry cash or cards — our guide: ${c.funds}.` },
        { t: "Pre-arrival forms", d: "Complete any online arrival declaration before flying." },
        { t: "Arrive", d: `Entry is granted at the airport for ${c.stay.toLowerCase()}.` },
      ];
    case "sponsor":
      return [
        { t: "Choose the visa length", d: c.stay },
        { t: "Send scans", d: "Passport, photo, CNIC — on WhatsApp." },
        { t: "Licensed sponsor files", d: c.applyAt },
        { t: "Visa issued", d: `Usually within ${c.processing}.` },
        { t: "Fly with documents", d: "Return ticket, hotel booking and funds — checked on arrival." },
      ];
    case "conditional":
      return [
        { t: "Check your existing visas", d: c.shortcut ?? "Some existing visas make the process faster." },
        { t: "Pick the route", d: "Quick online/visa-free route if you qualify, otherwise the standard application." },
        { t: "Prepare the file", d: "Checklist below, tailored to your route." },
        { t: "Submit", d: c.applyAt },
        { t: "Decision", d: `Typical turnaround: ${c.processing}.` },
      ];
    default: {
      const s = [
        { t: "Personal checklist", d: "Built for your job, finances and travel history." },
        { t: c.route === "vfs" ? "Online form & appointment" : "Application form", d: c.applyAt },
        { t: c.biometrics ? "Submit & biometrics" : "Submit documents", d: "Passport and original documents in the order officers expect." },
      ];
      if (c.interview) s.push({ t: "Interview", d: "Short, focused interview — we run a mock session beforehand." });
      s.push({ t: "Decision & collection", d: `Typical processing: ${c.processing}.` });
      return s;
    }
  }
}

export function documents(c: Country) {
  const online = ["evisa", "eta", "voa", "visafree", "sponsor"].includes(c.route);
  const base = online
    ? [
        "Passport scan — bio page, valid 6+ months",
        "Recent photo on white background",
        "CNIC copy",
        "Confirmed return-flight reservation",
        "Hotel booking or host's address",
        "Bank statement or proof of funds",
        "Polio vaccination certificate (NIMS) for leaving Pakistan",
      ]
    : [
        "Original passport (6+ months valid, 2 blank pages) and old passports",
        "Completed application form, signed",
        "Recent photos to the country's exact size",
        "CNIC copy; FRC for families; B-Form for children",
        "Bank statement (6 months) + bank maintenance certificate",
        "Employment letter with leave approval, or business registration & tax returns",
        "Return-flight reservation and hotel bookings",
        "Cover letter explaining purpose, dates and funding",
        "Polio vaccination certificate (NIMS)",
      ];
  // skip extras the base list already covers (tickets / hotels)
  const extras = (c.extraDocs ?? []).filter((d) => !(online && /^(confirmed )?return ticket$|^hotel booking$|^confirmed hotel booking$/i.test(d.trim())));
  return [...base, ...extras];
}

const REFUSALS = [
  "Bank statement with sudden, unexplained deposits",
  "Employment or business proof that doesn't match the form",
  "Hotel or flight dates that don't line up with the itinerary",
  "A vague purpose of visit — 'tourism' without a plan",
  "Previous refusals or overstays not declared",
  "Sponsor's documents missing income or status proof",
  "Photos or forms that don't follow the mission's exact format",
  "Funds too low for the length and cost of the trip",
];

export function refusals(c: Country) {
  // Strict countries and Asian sticker visas use the reasons from our own refusal cases (lib/refusals.ts).
  if (isStrict(c)) {
    const g = groundFor(c);
    const out = [...(g ? [`${g.letter}: ${g.means.split(/(?<=\.)\s/)[0].replace(/\.$/, "")}`] : []), ...STRICT_REASONS];
    if (c.region === "schengen") out.push("Applying to a Schengen state that isn't the main destination");
    return out;
  }
  if (isAsian(c) && !["voa", "visafree"].includes(c.route)) return [...ASIAN_REASONS, ...(c.interview ? ["Long, rehearsed or inconsistent interview answers"] : [])];
  const k = hash(c.slug);
  const out = [0, 1, 2, 3].map((i) => REFUSALS[(k + i * 3) % REFUSALS.length]);
  if (c.interview) out.push("Long, rehearsed or inconsistent interview answers");
  if (c.route === "sponsor") out.push("A sponsor whose licence or salary band doesn't qualify");
  if (c.region === "schengen") out.push("Applying to a Schengen state that isn't the main destination");
  return [...new Set(out)];
}

/** Up to 4 guides: ones written for this country first, then by route. */
function relatedGuides(c: Country) {
  const own = GUIDES.filter((g) => g.countries?.some((x) => x.slug === c.slug));
  const byRoute = ["evisa", "eta", "voa", "visafree"].includes(c.route)
    ? ["first-time-travel-abroad-from-pakistan", "polio-certificate-for-travel-pakistan", "how-to-avoid-visa-scams-pakistan"]
    : ["bank-statement-for-visa-pakistan", "visa-rejection-reasons", "cover-letter-for-visa", "travel-history-for-visa"];
  const rest = byRoute.map((s) => GUIDES.find((g) => g.slug === s)).filter(Boolean) as typeof GUIDES;
  return [...new Map([...own, ...rest].map((g) => [g.slug, g])).values()].slice(0, 6);
}

/** 40–60 word direct answer for featured snippets and voice assistants. */
function quickAnswer(c: Country, ours: Price) {
  if (c.advisory) return `Travel to ${c.name} is under an official advisory for Pakistani citizens. Leisure travel is not advised right now; read the advisory below and the Ministry of Foreign Affairs guidance before making any plans.`;
  const fee = c.fee ? `the official fee is ${feeText(c.fee)}` : "there is no visa fee";
  const HOW: Record<string, string> = {
    evisa: "need an eVisa, applied for online", eta: "need an electronic travel authorisation (ETA)", voa: "get a visa on arrival",
    visafree: "can enter without a visa", embassy: "need a visa from the embassy", vfs: "need a sticker visa through the visa centre",
    sponsor: "need a visa sponsored by a host or company in the country", conditional: "need a visa, unless they hold a valid US, UK or Schengen visa",
  };
  return `Pakistani passport holders ${HOW[c.route]} for ${c.name}. ${fee.charAt(0).toUpperCase() + fee.slice(1)}, processing takes ${c.processing.toLowerCase()} and you can stay ${c.stay.toLowerCase()}. You apply through ${lcFirst(c.applyAt)}. ${includesOfficial(ours) ? `Our all-inclusive ${c.name} visa price is ${priceText(ours).replace(/^From/, "from")}, embassy fee included.` : ours.kind === "file" ? `Our ${c.name} visa file processing is ${priceText(ours).replace(/^From/, "from")}, plus the official fee.` : `Our ${c.name} visa service starts at ${fmtPKR(ours.pkr)}, plus the official fee.`}`;
}

export function CountryPage({ c }: { c: Country }) {
  const faqs = c.advisory ? countryFaqs(c) : [...countryFaqs(c), ...searchFaqs(c), ...serpFaqs(c)].filter((q, i, a) => a.findIndex((x) => x.q === q.q) === i);
  const p = priceFor(c);
  const pkr = feePKR(c.fee);
  const related = COUNTRIES.filter((x) => x.region === c.region && x.slug !== c.slug).slice(0, 4);
  const popularOther = COUNTRIES.filter((x) => x.popular && x.region !== c.region).slice(0, 4);
  const url = `${SITE.url}${countryHref(c)}`;
  // Countries with a /requirements page: the full checklist lives there, this page keeps fee and process.
  const req = hasRequirementsPage(c);
  const nm = c.name.replace(/ \(.*\)/, "");

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <Crumbs items={[{ name: "Countries", href: "/countries" }, { name: `${c.name} visit visa from Pakistan` }]} />
          <div className="hero-grid" style={{ gridTemplateColumns: "1fr", maxWidth: 900 }}>
            <div>
              <span className="eyebrow">
                <img src={flagUrl(c.code, 40)} alt="" width={20} height={14} style={{ borderRadius: 3 }} /> {REGION_LABEL[c.region]} · Updated {SITE.feesCheckedOn}
              </span>
              <h1>
                {c.advisory ? <>{c.name} visa from Pakistan: <span className="grad">travel advisory</span></> : c.region === "schengen"
                  ? <>{c.name} visit visa from Pakistan: <span className="grad">{req ? <>price, ratio &amp; how to apply</> : <>price, requirements &amp; application</>}</span> <span className="h1-year">2026-27</span></>
                  : <>{c.name} visit visa from <span className="grad">Pakistan</span> <span className="h1-year">2026-27</span></>}
              </h1>
              <p className="lead">{c.intro}</p>
              <div className="btn-row">
                {c.advisory
                  ? <a className="btn btn-wa" href={`${SITE.whatsappHref}?text=${encodeURIComponent(`Hi, I have a question about travel to ${c.name}.`)}`}>Ask us before you plan</a>
                  : <a className="btn btn-wa" href={`${SITE.whatsappHref}?text=${encodeURIComponent(`Hi, I want a ${c.name} visit visa.`)}`}>Start my {c.name} visa</a>}
                {req ? <Link className="btn btn-ghost" href={requirementsHref(c)}>See requirements</Link> : <a className="btn btn-ghost" href="#documents">See documents</a>}
                <a className="btn btn-ghost" href="#faq">{faqs.length} FAQs</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="pass glass">
            <div className="pass-main">
              <div><small>Visa type</small><b>{ROUTE_LABEL[c.route]}</b></div>
              <div><small>Official fee</small><b>{feeText(c.fee)}{pkr ? ` ≈ ${fmtPKR(pkr)}` : ""}</b></div>
              <div><small>Processing</small><b>{c.processing}</b></div>
              <div><small>Stay allowed</small><b>{c.stay}</b></div>
              <div><small>Interview</small><b>{c.interview ? "Yes" : "Usually not"}</b></div>
              <div><small>Biometrics</small><b>{c.biometrics ? "Yes" : "No"}</b></div>
            </div>
            <div className="pass-stub">
              {c.advisory
                ? <div><small className="muted">STATUS</small><div className="big" style={{ color: "#ff8a8a" }}>Advisory</div></div>
                : <div><small className="muted">{priceKind(p).toUpperCase()}{p.from ? " FROM" : ""}</small><div className="big">{fmtPKR(p.pkr)}</div></div>}
              <div className="barcode" aria-hidden />
              <small className="muted">PAK → {c.code.toUpperCase()} · {c.flight.replace("≈ ", "")}</small>
            </div>
          </div>
          <p className="notice" style={{ marginTop: 14 }}>
            Official fees are approximate and were last checked in {SITE.feesCheckedOn}. Always confirm on the official portal:{" "}
            <a href={c.portal} target="_blank" rel="noopener nofollow">{new URL(c.portal).hostname}</a>. {includesOfficial(p) ? <>Our {c.name} price already includes the embassy fee.</> : <>Our fee is separate and fixed.</>}
          </p>
          {c.advisory && (
            <div className="notice notice-danger" role="alert" style={{ marginTop: 12 }}>
              <b>Travel advisory.</b> {c.advisory} Check the Government of Pakistan's latest advice before any travel. We do not sell tourist packages to {c.name} while this advisory applies.
            </div>
          )}
          {isDropbox(c.slug) && (
            <div className="dropbox-badge" style={{ marginTop: 12 }}>
              <span className="db-seal" aria-hidden="true">✓</span>
              <div>
                <b>Authorised drop box for {c.name} visas</b>
                <span>Applications are lodged through our sister company <a href={DROPBOX.url} target="_blank" rel="noopener">{DROPBOX.company}</a>, an authorised visa drop box for {c.name}. No sub-agents and no middlemen between your file and the embassy channel.{DROPBOX.proof[c.slug] && <> <a href={DROPBOX.proof[c.slug].url} target="_blank" rel="noopener">See the {DROPBOX.proof[c.slug].label} list of authorised agents ↗</a></>}</span>
              </div>
            </div>
          )}
          {c.verify && !c.advisory && (
            <p className="notice" style={{ marginTop: 12 }}>
              Few Pakistani travellers visit {c.name}, and its entry rules change without much notice. Treat the details below as a starting point: we confirm the current rule with the embassy or airline before you book anything or pay us.
            </p>
          )}
        </div>
      </section>

      <section style={{ paddingTop: 10 }}>
        <div className="wrap layout">
          <article className="prose">
            <div className="quick-answer" id="quick-answer">
              <span className="qa-tag">Quick answer</span>
              <p className="mb0">{quickAnswer(c, p)}</p>
            </div>
            {VISA_STATUS[c.slug] && (
              <div className="block glass" id="status">
                <h2 className="mt0">Is the {nm} visa open or not for Pakistanis?</h2>
                <p><b>{VISA_STATUS[c.slug].short}.</b> {VISA_STATUS[c.slug].detail}</p>
                <p className="small mb0">{VISA_STATUS[c.slug].confirm} Status checked {STATUS_CHECKED}.</p>
              </div>
            )}
            {req ? (
              <div className="block glass" id="requirements">
                <h2 className="mt0">{c.name} {c.region === "schengen" ? "visa" : "visit visa"} at a glance (2026-27)</h2>
                <div className="tbl-wrap">
                  <table className="tbl">
                    <tbody>{requirementsTable(c, pkr).slice(0, 5).map(([k, v]) => <tr key={k}><td>{k}</td><td>{v}</td></tr>)}</tbody>
                  </table>
                </div>
                <p className="small mb0">Funds, bank statement period, passport and photo rules, and the documents for each type of applicant: <Link href={requirementsHref(c)}>{nm} visa requirements for Pakistanis →</Link></p>
              </div>
            ) : (
              <div className="block glass" id="requirements">
                <h2 className="mt0">{c.name} {c.region === "schengen" ? "visa" : "visit visa"} requirements for Pakistani citizens (2026-27)</h2>
                <div className="tbl-wrap">
                  <table className="tbl">
                    <thead><tr><th>Requirement</th><th>For Pakistani passport holders</th></tr></thead>
                    <tbody>{requirementsTable(c, pkr).map(([k, v]) => <tr key={k}><td>{k}</td><td>{v}</td></tr>)}</tbody>
                  </table>
                </div>
              </div>
            )}

            {!c.advisory && <VisaTypes c={c} />}
            <SchengenRule c={c} />

            {c.shortcut && (
              <div className="block glass" style={{ borderColor: "rgba(139,108,255,.5)" }}>
                <h2 className="mt0">Got a valid US, UK, Canada or Schengen visa?</h2>
                <p className="mb0">{c.shortcut}</p>
              </div>
            )}

            <div className="block glass">
              <h2 className="mt0">How to apply for {/^[AEIOU]/.test(c.name) ? "an" : "a"} {c.name} {c.region === "schengen" ? "visa" : "visit visa"} from Pakistan: step by step</h2>
              <p>Route: <b>{ROUTE_LABEL[c.route]}</b>. Where: {c.applyAt}.</p>
              <div className="steps">
                {steps(c).map((s) => <div className="step" key={s.t}><b>{s.t}</b><span>{s.d}</span></div>)}
              </div>
            </div>

            {(c.route === "evisa" || c.route === "eta") && !c.advisory && (
              <div className="block glass" id="evisa">
                <h2 className="mt0">{c.name} {c.route === "eta" ? "ETA" : "e-Visa"} for Pakistani citizens</h2>
                <ul>
                  <li><b>Where to apply:</b> {c.applyAt}. Use only <a href={c.portal} target="_blank" rel="noopener nofollow">{new URL(c.portal).hostname}</a>; look-alike sites charge extra.</li>
                  <li><b>Processing:</b> {c.processing}.</li>
                  <li><b>Stay allowed:</b> {c.stay}.</li>
                  <li><b>Official fee:</b> {feeText(c.fee)}{pkr ? ` (about ${fmtPKR(pkr)})` : ""}.</li>
                  <li><b>On approval:</b> print the {c.route === "eta" ? "ETA" : "e-Visa"} and carry it with your return ticket and hotel booking; airlines check it at check-in.</li>
                </ul>
              </div>
            )}

            <div className="block glass" id="processing">
              <h2 className="mt0">{c.name} {c.region === "schengen" ? "visa" : "visit visa"} processing time from Pakistan</h2>
              <div className="tbl-wrap">
                <table className="tbl">
                  <tbody>
                    <tr><td>Standard processing</td><td>{c.processing}</td></tr>
                    <tr><td>Our file preparation</td><td>{["evisa", "eta", "voa", "visafree"].includes(c.route) ? "1–2 working days" : "3–5 working days, plus appointment availability"}</td></tr>
                    <tr><td>When to start</td><td>{["evisa", "eta", "voa", "visafree"].includes(c.route) ? "3–4 weeks before travel" : STRICT.includes(c.region) ? "8–12 weeks before travel" : "4–6 weeks before travel"}</td></tr>
                    <tr><td>Peak-season delays</td><td>{c.region === "gulf" || c.region === "middle-east" ? "Eid holidays and Umrah season" : STRICT.includes(c.region) ? "May–August, plus December" : "School holidays (June–August) and December"}</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            <ProcessingByType c={c} />

            {!c.advisory && (
              <div className="block glass" id="validity">
                <h2 className="mt0">{c.name} visa validity vs length of stay</h2>
                <div className="tbl-wrap"><table className="tbl"><tbody>
                  {validityStay(c).map(([k, v]) => <tr key={k}><td>{k}</td><td>{v}</td></tr>)}
                </tbody></table></div>
              </div>
            )}

            {req ? (
              <div className="block glass" id="documents">
                <h2 className="mt0">{c.name} visa documents</h2>
                <p className="mb0">
                  The {nm} checklist has {documents(c).length} core documents{(() => { const k = (c.extraDocs ?? []).filter((d) => documents(c).includes(d)).length; return k ? `, including ${k} added for ${nm}` : ""; })()}, plus extra papers depending on whether you are employed, run a business, study, are retired or travel with children.
                  It is kept on its own page so it can be updated the day a mission changes it: <Link href={requirementsHref(c)}>{nm} visa requirements and documents for Pakistanis →</Link>
                </p>
              </div>
            ) : (
              <>
                <div className="block glass" id="documents">
                  <h2 className="mt0">{c.name} {c.region === "schengen" ? "visa" : "tourist visa"} documents required from Pakistan</h2>
                  <ul>{documents(c).map((d) => <li key={d}>{d}</li>)}</ul>
                  <p className="small muted mb0">Recommended funds for a solo traveller: {c.funds}. Your exact checklist depends on your job, sponsor and travel history — we send a personal one on WhatsApp.</p>
                </div>
                <DocGroups c={c} />
              </>
            )}

            {!c.advisory && (() => { const s = usUkSchengen(c); return (
              <div className="block glass" id="us-uk-schengen">
                <h2 className="mt0">Got a valid US, UK, Canada or Schengen visa?</h2>
                <p className="mb0"><b>{s.verdict}.</b> {s.detail}</p>
              </div>
            ); })()}

            <div className="block glass" id="fees">
              <h2 className="mt0">{c.name} {c.region === "schengen" ? "visa price" : "visit visa fee"} from Pakistan (2026-27){c.region === "schengen" ? "" : ": price in PKR"}</h2>
              <div className="tbl-wrap">
                <table className="tbl">
                  <thead><tr><th>Item</th><th>Amount</th><th>Paid to</th></tr></thead>
                  <tbody>
                    <tr><td>Official visa fee — {c.fee?.label ?? "entry"}</td><td>{feeText(c.fee)}{pkr ? ` (≈ ${fmtPKR(pkr)})` : ""}</td><td>{!c.advisory && includesOfficial(p) ? "Included in our price" : `${c.name} authorities`}</td></tr>
                    {c.feeExtra && <tr><td>Other official / centre charges</td><td colSpan={2}>{c.feeExtra}</td></tr>}
{!c.advisory && (
                    <tr><td><b>Visa Consultancy — {priceKind(p).toLowerCase()}</b></td><td><b>{priceText(p)}</b></td><td>{includesOfficial(p) ? "Us: embassy fee + our processing fee, one payment" : "Us (our fee)"}</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
              {c.fee && (PAIR_CODES as readonly string[]).includes(c.fee.cur) && (
                <p className="small mb0" style={{ marginTop: 10 }}>Convert the fee at today's rate: <Link href={pairHref(c.fee.cur)}>{c.fee.cur} to PKR ({CURRENCY_NAMES[c.fee.cur]}) converter</Link>.</p>
              )}
            </div>

            <FeesByAge c={c} />

            {!c.advisory && <><h2 id="price">{c.name} visa price with Visa Consultancy</h2>
            <Prices name={nm} p={p} /></>}

            <div className="block glass" style={{ marginTop: 18 }}>
              <h2 className="mt0">Our consultant's tip for {c.name}</h2>
              <p className="mb0">{c.tip}</p>
            </div>

            {schengenRatio(c) && (
              <div className="block glass" id="success-rate">
                <h2 className="mt0">{c.name} visa ratio from Pakistan: success and refusal rate (latest data, 2025)</h2>
                <p>{schengenRatio(c)}</p>
                <p className="small muted mb0">Source: {SCHENGEN_SOURCE}. <Link href="/blog/schengen-visa-success-rate-pakistan">Compare all Schengen countries →</Link></p>
              </div>
            )}

            <div className="block glass" id="rejection">
              <h2 className="mt0">Common reasons for {c.name} visa rejection</h2>
              <ul>
                {refusals(c).map((r) => <li key={r}>{r}</li>)}
              </ul>
              {groundFor(c) && <p><b>How to fix it:</b> {groundFor(c)!.fix}</p>}
              <p className="small muted mb0">Refused before? You can reapply once the reason is fixed. Read <Link href={`/blog/visa-rejection-reasons${groundFor(c) ? `#${groundFor(c)!.anchor}` : ""}`}>{`why ${isStrict(c) ? `${groundFor(c)?.country ?? c.name} ` : ""}visas get refused`}</Link>, or let our <Link href="/services/visa-refusal-review">refusal review</Link> check the file first.</p>
            </div>

            <ProTips c={c} />

            {!c.advisory && (
              <div className="block glass" id="before-you-fly">
                <h2 className="mt0">Before you fly to {c.name}: airport checks in Pakistan</h2>
                <ul>{beforeYouFly(c).map((x) => <li key={x}>{x}</li>)}</ul>
                {ARRIVAL_CARD[c.slug] && <p className="mb0">Official arrival card: <a href={ARRIVAL_CARD[c.slug].url} target="_blank" rel="noopener">{ARRIVAL_CARD[c.slug].name}</a> (free).</p>}
              </div>
            )}

            <div className="block glass">
              <h2 className="mt0">Planning your {c.name} trip</h2>
              <div className="tbl-wrap">
                <table className="tbl">
                  <tbody>
                    <tr><td>Capital</td><td>{c.capital}</td></tr>
                    <tr><td>Currency</td><td>{c.currency}</td></tr>
                    <tr><td>Language</td><td>{c.language}</td></tr>
                    <tr><td>Flight from Pakistan</td><td>{c.flight}</td></tr>
                    <tr><td>Best time to visit</td><td>{c.bestTime}</td></tr>
                    <tr><td>Top places</td><td>{c.places.join(" · ")}</td></tr>
                  </tbody>
                </table>
              </div>
              <p className="small" style={{ marginTop: 12 }}>
                Need flights or hotels? <Link href="/services/air-ticketing">Air ticketing</Link> · <Link href="/services/hotel-booking">Hotel booking</Link> · <Link href="/services/travel-insurance">Travel insurance</Link>
              </p>
            </div>

{!c.advisory && (
            <div className="block glass">
              <h2 className="mt0">Why travellers choose Visa Consultancy for {c.name}</h2>
              <p>
                {c.route === "evisa" || c.route === "eta" || c.route === "voa" || c.route === "visafree"
                  ? `${c.name} is a ${ROUTE_LABEL[c.route].toLowerCase()} destination, so many travellers can manage alone — we'll say so honestly. Where we add value is consistency: bookings, funds and dates that match exactly, checked by someone who files these every week.`
                  : `For a ${ROUTE_LABEL[c.route].toLowerCase()} like ${c.name}, the file is judged as a whole. Our price is fixed and published (${priceText(p)}${includesOfficial(p) ? ", embassy fee included" : ", official fee shown separately"}), and every application is filed in your own name and email from our Blue Area office.`}
              </p>
              <p className="small mb0">
                Our sister sites{" "}
                <a href="https://osconsultants.pk" target="_blank" rel="noopener">osconsultants.pk</a> and{" "}
                <a href="https://ostravels.com" target="_blank" rel="noopener">ostravels.com</a> handle consultancy and ticketing for the same team.
              </p>
            </div>
            )}

            <HowWeHelp c={c} />
            {hasConsultantPages(c) && (
              <div className="block glass consult-links">
                <h2 className="mt0">Need a {nm} visa consultant?</h2>
                <div className="help-grid">
                  <Link className="help-card" href={consultantHref(c, "local")}><b>{nm} visa consultant in Islamabad</b><span>Our Blue Area service: timeline, fees and your first visit.</span><em>See the service →</em></Link>
                  <Link className="help-card" href={consultantHref(c, "best")}><b>{nm} visa consultant in Pakistan</b><span>How to choose an agent: 8 checks, red flags and real costs.</span><em>Read the guide →</em></Link>
                  {req && <Link className="help-card" href={requirementsHref(c)}><b>{nm} visa requirements</b><span>Every document, by applicant type, with funds and photo rules.</span><em>See the checklist →</em></Link>}
                </div>
              </div>
            )}

            <div className="block glass" id="related">
              <h2 className="mt0">Related {c.name} guides, services & official portals</h2>
              <div className="grid g3 links3">
                <div>
                  <h3>Guides</h3>
                  <ul className="plain">{relatedGuides(c).map((g) => <li key={g.slug}><Link href={articleHref(g)}>{g.h1}</Link></li>)}</ul>
                </div>
                <div>
                  <h3>Services</h3>
                  <ul className="plain">
                    <li><Link href="/services/embassy-appointment-booking">Embassy & visa-centre appointments</Link></li>
                    <li><Link href="/services/travel-insurance">Travel insurance</Link></li>
                    <li><Link href="/services/flight-hotel-reservation-for-visa">Flight & hotel reservations for visas</Link></li>
                    <li><Link href="/services/document-attestation">Document attestation</Link></li>
                    <li><Link href="/locations/visa-consultant-in-islamabad">Our Islamabad office</Link></li>
                  </ul>
                </div>
                <div>
                  <h3>Official sources</h3>
                  <ul className="plain">
                    <li><a href={c.portal} target="_blank" rel="noopener nofollow">{c.name}: {new URL(c.portal).hostname}</a></li>
                    <li><a href="https://mofa.gov.pk" target="_blank" rel="noopener nofollow">Ministry of Foreign Affairs, Pakistan</a></li>
                    <li><a href="https://nims.nih.org.pk" target="_blank" rel="noopener nofollow">Polio certificate (NIMS)</a></li>
                    <li><Link href="/official-links">All official visa portals</Link></li>
                  </ul>
                </div>
              </div>
            </div>

            <FaqList faqs={faqs} title={`FAQs: ${c.name} visit visa from Pakistan`} />
            <Summary c={c} />
            <RegionFees c={c} />
          </article>

          <aside className="aside">
            {!c.advisory && <CostCalculator name={c.name} officialPKR={pkr} price={p.pkr} allIn={includesOfficial(p)} whatsapp={SITE.whatsappHref} feeNote={c.fee?.cur === "VAR" ? "set by the embassy" : undefined} />}
            <ContactCard />
            <NetworkCard />
          </aside>
        </div>
      </section>

      <section>
        <div className="wrap">
          <h2>More {REGION_LABEL[c.region]} visas</h2>
          <div className="grid g4">{related.map((r) => <CountryCard key={r.slug} c={r} />)}</div>
          <h2 style={{ marginTop: 34 }}>Popular with Pakistani travellers</h2>
          <div className="grid g4">{popularOther.map((r) => <CountryCard key={r.slug} c={r} />)}</div>
        </div>
      </section>

      <CtaBand title={c.advisory ? `Planning travel in the region?` : `Ready to apply for ${c.name}?`} seed={c.slug} />
      <JsonLd data={pageLd({ path: countryHref(c), name: `${c.name} visit visa from Pakistan`, description: quickAnswer(c, p) })} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: `${c.name} visit visa assistance for Pakistani citizens`,
          serviceType: "Visa consultancy",
          url,
          areaServed: { "@type": "Country", name: "Pakistan" },
          provider: { "@id": `${SITE.url}/#business` },
          offers: c.advisory ? undefined : {
            "@type": "Offer",
            name: `${c.name} visa, ${priceKind(p).toLowerCase()}`,
            price: p.pkr,
            priceCurrency: "PKR",
            url,
          },
        }}
      />
    </>
  );
}
