import Link from "next/link";
import type { Country } from "@/lib/countries";
import { ROUTE_LABEL, feePKR, lcFirst, REGION_LABEL, RATES } from "@/lib/countries";
import { countryHref } from "@/lib/routes";
import { SITE, DROPBOX, isDropbox } from "@/lib/site";
import { an } from "@/lib/faqs";
import { consultantHref } from "@/lib/consultants";
import { SCHENGEN_PK_2025, SCHENGEN_PK_TOTAL, SCHENGEN_SOURCE } from "@/lib/europe";
import {
  REQUIREMENT_COUNTRIES, requirementsHref, requirementsFaqs, plainName, isOnlineRoute,
  photoRule, passportRule, statementRule, translationRule, insuranceRule, documentMistakes,
} from "@/lib/requirements";
import { Crumbs, FaqList, CtaBand, ContactCard, NetworkCard, JsonLd, flagUrl } from "./ui";
import { documents, requirementsTable } from "./CountryPage";
import { DocGroups } from "./CountryExtras";
import { pageLd } from "@/lib/schema";

const sch = (c: Country) => c.region === "schengen";

/** Applicant types for online / on-arrival routes (DocGroups covers the embassy routes). */
function OnlineProfiles({ c }: { c: Country }) {
  if (!isOnlineRoute(c)) return null;
  const n = plainName(c);
  const arrival = c.route === "voa" || c.route === "visafree";
  const groups: [string, string[]][] = [
    ["Families", ["One application per person, children included", "FRC to show the relationship", "Bookings that list every traveller by name"]],
    ["Wife travelling on husband's funds", ["Husband's bank statement and CNIC", "Nikah Nama with English translation", "Short sponsorship note from the husband"]],
    ["Students", ["Student card or enrolment letter", "Parent's bank statement and CNIC", "Leave or holiday letter for term-time travel"]],
    ["Visiting friends or family", [`Host's address in ${n} and a copy of their passport or residence card`, "Invitation note with dates and where you will stay", "Your own return ticket: hosts can't replace it"]],
  ];
  return (
    <div className="block glass" id="by-applicant">
      <h2 className="mt0">{n} {arrival ? "entry" : ROUTE_LABEL[c.route].toLowerCase()} documents by traveller type</h2>
      <p>{arrival
        ? `${n} has no application, but the airline in Pakistan and immigration on arrival check that your papers fit your situation. Add these to the core list:`
        : `The ${n} form asks who is paying and who you are travelling with. Upload these with the core scans so the answers match:`}</p>
      <div className="doc-groups">
        {groups.map(([h, items]) => (
          <div key={h}><h3>{h}</h3><ul>{items.map((d) => <li key={d}>{d}</li>)}</ul></div>
        ))}
      </div>
    </div>
  );
}

/** How the file is handed in: the order of papers, the upload rules, or the arrival check. */
function Submission({ c }: { c: Country }) {
  const n = plainName(c);
  if (c.route === "evisa" || c.route === "eta") {
    return (
      <div className="block glass" id="upload">
        <h2 className="mt0">Uploading your {n} {c.route === "eta" ? "ETA" : "eVisa"} documents</h2>
        <ul>
          <li><b>Where:</b> only <a href={c.portal} target="_blank" rel="noopener nofollow">{new URL(c.portal).hostname}</a>. Look-alike sites charge extra and some never file the application.</li>
          <li><b>Scans:</b> colour, all four corners visible, no glare on the passport's photo page. Phone scans are fine if they are sharp.</li>
          <li><b>File limits:</b> check the size and format shown next to each upload box before you start; resize, don't crop, if a file is too big.</li>
          <li><b>Names:</b> type your name exactly as it appears in the passport's machine-readable line, surname first if the form asks.</li>
          <li><b>Payment:</b> an international-enabled card; keep the payment reference with the application number.</li>
        </ul>
        <p className="small mb0">Processing then takes {c.processing.toLowerCase()}. Print the approval: the airline in Pakistan asks for it at check-in.</p>
      </div>
    );
  }
  if (c.route === "voa" || c.route === "visafree") {
    return (
      <div className="block glass" id="arrival">
        <h2 className="mt0">What is checked when you land in {n}</h2>
        <p>{c.route === "voa" ? `The visa is issued at the airport, so the requirements are checked there, not in advance.` : `No visa is needed, but entry is still granted by the officer on the day.`} Keep these in one folder, in this order:</p>
        <ol className="tips">
          <li>Passport ({passportRule(c).toLowerCase()})</li>
          <li>Printed return ticket and hotel booking for the whole stay</li>
          <li>Funds: cash, a card, and a recent statement on your phone (guide: {c.funds})</li>
          {c.route === "voa" && <li>The visa-on-arrival fee in the accepted currency</li>}
          <li>Polio vaccination certificate (asked for at departure in Pakistan)</li>
        </ol>
        <p className="small mb0">Stay allowed: {c.stay.toLowerCase()}.</p>
      </div>
    );
  }
  const order = [
    "Application form, signed, with the appointment confirmation on top",
    "Passport, then copies of the bio page and any previous visas",
    "Photos, attached where the form shows",
    ...(sch(c) ? ["Travel medical insurance certificate"] : []),
    "Flight and hotel reservations, then the day-by-day itinerary",
    "Cover letter",
    "Bank statement, maintenance certificate, then tax returns",
    "Job or business documents",
    "Family documents (FRC, Nikah Nama, B-Form) and sponsor papers last",
  ];
  return (
    <div className="block glass" id="submission">
      <h2 className="mt0">How to arrange your {n} file for submission</h2>
      <p>Officers at {lcFirst(c.applyAt)} read files quickly. Put the papers in the order below, originals in one set and photocopies in another, with no staples through the passport.</p>
      <ol className="tips">{order.map((o) => <li key={o}>{o}</li>)}</ol>
      {(c.biometrics || c.interview) && (
        <p className="small mb0">
          {c.biometrics && <>Fingerprints and a photo are taken at submission, so the applicant must attend in person. </>}
          {c.interview && <>{n} also interviews applicants: be ready to explain every document in the file.</>}
        </p>
      )}
    </div>
  );
}

/** Schengen states with their own Pakistan figures: how hard the document check is in practice. */
function Strictness({ c }: { c: Country }) {
  const n = plainName(c);
  const st = SCHENGEN_PK_2025[c.slug];
  const all = Object.entries(SCHENGEN_PK_2025);
  const byRefusal = [...all].sort((a, b) => a[1].refusal - b[1].refusal);
  const byVolume = [...all].sort((a, b) => b[1].applications - a[1].applications);
  const rank = byRefusal.findIndex(([s]) => s === c.slug) + 1;
  const vol = byVolume.findIndex(([s]) => s === c.slug) + 1;
  const diff = Math.round((st.refusal - SCHENGEN_PK_TOTAL.refusal) * 10) / 10;
  const ord = (x: number) => `${x}${x % 10 === 1 && x !== 11 ? "st" : x % 10 === 2 && x !== 12 ? "nd" : x % 10 === 3 && x !== 13 ? "rd" : "th"}`;
  const advice = st.refusal < 30
    ? `${n} refuses fewer Pakistani applicants than most Schengen states, but a low rate reflects the mix of applicants as much as the rules. A complete, consistent file is still what gets the visa.`
    : st.refusal < 50
      ? `${n} sits in the middle. Officers usually refuse for one clear gap, most often funds that don't match the trip or a weak link to your job in Pakistan, so close every gap before you apply.`
      : `${n} refuses more than half of applications lodged in Pakistan. Apply only with a settled travel history or very strong ties (job, business, family), a statement that built up naturally and a trip that clearly centres on ${n}.`;
  return (
    <div className="block glass" id="strictness">
      <h2 className="mt0">How strictly {n} checks Pakistani files</h2>
      <div className="tbl-wrap"><table className="tbl"><tbody>
        <tr><td><b>Applications lodged in Pakistan (2025)</b></td><td>{st.applications.toLocaleString("en-US")}, the {vol === 1 ? "" : `${ord(vol)} `}busiest of {all.length} Schengen missions</td></tr>
        <tr><td><b>Refusal rate</b></td><td>{st.refusal}%, {diff > 0 ? `${diff} points above` : `${Math.abs(diff)} points below`} the Schengen average of {SCHENGEN_PK_TOTAL.refusal}%</td></tr>
        <tr><td><b>Rank</b></td><td>{ord(rank)} lowest refusal rate of {all.length}</td></tr>
      </tbody></table></div>
      <p className="mb0">{advice}</p>
      <p className="small muted mb0">Source: {SCHENGEN_SOURCE}.</p>
    </div>
  );
}

/** The itinerary is a required document: a sample built from the country's own places and season. */
function Itinerary({ c }: { c: Country }) {
  const n = plainName(c);
  const pl = c.places;
  const code = (c.currency.match(/\(([A-Z]{3})\)/) || [])[1];
  const rate = code ? RATES[code] : 0;
  const fundsPkr = Number((c.funds.match(/PKR ([\d,]+)/) || [])[1]?.replace(/,/g, "") || 0);
  const roundSig = (x: number) => { const p = 10 ** (Math.floor(Math.log10(x)) - 1); return Math.round(x / p) * p; };
  const local = rate && fundsPkr && code !== "PKR" ? roundSig(fundsPkr / rate) : 0;
  const rows: [string, string, string][] = [
    ["Day 1", `Fly from Pakistan (${c.flight.replace("≈ ", "about ")}) and check in at the first hotel`, "Flight reservation and first hotel night"],
    ...(pl[1] ? [["Days 2–3", `${pl[0]} and ${pl[1]}`, "Hotel reservation for every night, in your name"] as [string, string, string]] : []),
    ...(pl[2] ? [["Days 4–5", `${pl[2]}${pl[3] ? `, then ${pl[3]}` : ""}`, "Hotel or transfer booking for each new city"] as [string, string, string]] : []),
    ["Last day", "Return flight to Pakistan", "Return reservation matching the dates on your form"],
  ];
  return (
    <div className="block glass" id="itinerary">
      <h2 className="mt0">Your {n} itinerary: a sample that matches the bookings</h2>
      <p>The itinerary is the document officers compare with everything else, so write it from your reservations. A typical first {n} trip from Pakistan:</p>
      <div className="tbl-wrap"><table className="tbl">
        <thead><tr><th>Day</th><th>Plan</th><th>What proves it</th></tr></thead>
        <tbody>{rows.map(([a, b, d]) => <tr key={a}><td><b>{a}</b></td><td>{b}</td><td>{d}</td></tr>)}</tbody>
      </table></div>
      <p className="small mb0">
        Best season: {c.bestTime}{isOnlineRoute(c) ? "; hotels for those months fill first, so reserve early" : "; appointments and hotels for those months go first, so apply early"}.
        {" "}Money is spent in {c.currency}{local ? `: the suggested PKR balance is roughly ${code} ${local.toLocaleString("en-US")}` : ""}.
      </p>
    </div>
  );
}

export function RequirementsPage({ c }: { c: Country }) {
  const n = plainName(c);
  const pkr = feePKR(c.fee);
  const docs = documents(c);
  const extra = (c.extraDocs ?? []).filter((d) => docs.includes(d));
  const funds = c.funds.split(/ \(| with/)[0];
  const pp = passportRule(c);
  const faqs = requirementsFaqs(c, docs.length);
  const stats = SCHENGEN_PK_2025[c.slug];
  const same = REQUIREMENT_COUNTRIES.filter((x) => x.region === c.region && x.slug !== c.slug);
  const k = same.findIndex((x) => x.slug > c.slug);
  const near = [...same.slice(Math.max(0, k)), ...same.slice(0, Math.max(0, k))].slice(0, 4);
  const online = isOnlineRoute(c);
  const answer = `To meet the ${n} visa requirements, a Pakistani applicant needs a passport ${pp.charAt(0).toLowerCase() + pp.slice(1)}, ${docs.length} core documents${extra.length ? ` (${extra.length} of them added for ${n})` : ""} and funds of about ${funds}. ${online ? `Most papers are uploaded or shown on arrival.` : `Bank statements must cover the ${/6 months/.test(statementRule(c)) ? "last 6 months" : "last few months"}.`}`;
  const lead = `Every document a Pakistani passport holder needs for ${an(n)} ${sch(c) ? "Schengen" : "visit"} visa in 2026-27, sorted by type of applicant, with the bank-balance, passport, photo, translation and insurance rules ${n} applies.`;

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <Crumbs items={[{ name: "Requirements", href: "/requirements" }, { name: `${n} visa requirements` }]} />
          <span className="eyebrow"><img src={flagUrl(c.code, 40)} alt="" width={20} height={14} style={{ borderRadius: 3 }} /> {REGION_LABEL[c.region]} · Checked {SITE.feesCheckedOn}</span>
          <h1 style={{ maxWidth: 980 }}>{n} visa requirements for Pakistanis <span className="h1-year">2026-27</span></h1>
          <p className="lead" style={{ maxWidth: 820 }}>{lead}</p>
          <div className="btn-row">
            <a className="btn btn-wa" href={`${SITE.whatsappHref}?text=${encodeURIComponent(`Hi, please check my documents for ${an(n)} visa.`)}`}>Get my documents checked</a>
            <Link className="btn btn-ghost" href="/tools/document-checklist">Checklist tool</Link>
            <a className="btn btn-ghost" href="#faq">{faqs.length} FAQs</a>
          </div>
          <div className="qfacts glass">
            <div><small>Route</small><b>{ROUTE_LABEL[c.route]}</b></div>
            <div><small>Core documents</small><b>{docs.length}</b></div>
            <div><small>Funds (1 adult)</small><b>{funds}</b></div>
            <div><small>Interview</small><b>{c.interview ? "Yes" : "Usually not"}</b></div>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap layout">
          <article className="prose">
            <div className="quick-answer" id="quick-answer">
              <span className="qa-tag">In short</span>
              <p className="mb0">{answer}</p>
            </div>

            {c.verify && (
              <p className="notice">Few Pakistanis travel to {n}, and its rules can change with little notice. We confirm this list with the embassy or airline for your dates before you collect anything.</p>
            )}

            <div className="block glass" id="requirements">
              <h2 className="mt0">{n} visa requirements at a glance</h2>
              <div className="tbl-wrap"><table className="tbl">
                <thead><tr><th>Requirement</th><th>For Pakistani passport holders</th></tr></thead>
                <tbody>{requirementsTable(c, pkr).map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody>
              </table></div>
            </div>

            <div className="block glass" id="checklist">
              <h2 className="mt0">{n} visa checklist: the {docs.length} core documents</h2>
              <p>Everyone applying from Pakistan needs these, whatever their job or age{online ? "" : ". Bring the originals and one set of photocopies"}.</p>
              <ol className="tips">{docs.map((d) => <li key={d}>{d}</li>)}</ol>
              {extra.length > 0 && (
                <p className="small mb0"><b>Added for {n}:</b> {extra.join("; ")}. Items like {extra.length > 1 ? "these" : "this"}, outside the usual Pakistani checklist, are what we most often find missing in files we review.</p>
              )}
            </div>

            <div className="block glass" id="tip">
              <h2 className="mt0">Our document tip for {n}</h2>
              <p className="mb0">{c.tip}</p>
            </div>

            <DocGroups c={c} />
            <OnlineProfiles c={c} />

            <div className="block glass" id="funds">
              <h2 className="mt0">{n} bank statement and funds requirements</h2>
              <div className="tbl-wrap"><table className="tbl"><tbody>
                <tr><td><b>Suggested balance</b></td><td>{funds} for one adult, plus more for each extra traveller</td></tr>
                <tr><td><b>Statement period</b></td><td>{statementRule(c)}</td></tr>
                <tr><td><b>If someone else pays</b></td><td>Sponsor's letter, their statement and CNIC, and proof of relationship (FRC or Nikah Nama)</td></tr>
                <tr><td><b>Large recent deposits</b></td><td>Explain each one in writing with evidence: sale deed, salary arrears, loan repayment, gift deed</td></tr>
              </tbody></table></div>
              {stats ? (
                <p className="small mb0">Schengen refusal letters most often cite funds or an unclear purpose of the trip, so this part of the {n} file carries the most weight (see the mission's own figures below).</p>
              ) : (
                <p className="small mb0">There is no single published minimum for {n}: officers judge whether the balance fits your trip ({n} allows {c.stay.toLowerCase()}) and whether it built up normally. Our <Link href="/tools/bank-balance-calculator">bank balance calculator</Link> gives a figure for your dates.</p>
              )}
            </div>

            {stats && <Strictness c={c} />}

            <Itinerary c={c} />

            <div className="block glass" id="passport-photo">
              <h2 className="mt0">Passport, photo and translation rules for {n}</h2>
              <div className="tbl-wrap"><table className="tbl"><tbody>
                <tr><td><b>Passport</b></td><td>{passportRule(c)}. Keep old passports: they prove your travel history.</td></tr>
                <tr><td><b>Photo</b></td><td>{photoRule(c)}</td></tr>
                <tr><td><b>Language</b></td><td>{translationRule(c)}</td></tr>
                <tr><td><b>Insurance</b></td><td>{insuranceRule(c)}</td></tr>
              </tbody></table></div>
            </div>

            <Submission c={c} />

            <div className="block glass" id="children">
              <h2 className="mt0">Children travelling to {n}</h2>
              <ul className="mb0">
                <li>A passport of their own, valid for the whole trip.</li>
                <li>B-Form or birth certificate, plus the FRC showing both parents.</li>
                <li>If one parent stays in Pakistan: a signed consent letter with that parent's CNIC copy{sch(c) ? ", and both parents sign the Schengen form for a child under 18" : ""}.</li>
                <li>{online ? `A separate ${n} application for each child, even an infant.` : `A separate form and fee for each child${sch(c) ? " (EUR 45 from 6 to 11 years, free under 6)" : ""}.`}</li>
              </ul>
            </div>

            <div className="block glass notice-warn" id="mistakes">
              <h2 className="mt0">Document mistakes we fix most often on {n} files</h2>
              <ul className="mb0 x-list">{documentMistakes(c).map((m) => <li key={m}>{m}</li>)}</ul>
            </div>

            {isDropbox(c.slug) && (
              <div className="block glass">
                <h2 className="mt0">Submitting through an authorised drop box</h2>
                <p className="mb0">Our sister company {DROPBOX.company} is an authorised drop box for {n}. We check every document on this list before the file is lodged, so it reaches the embassy channel complete.{DROPBOX.proof[c.slug] && <> <a href={DROPBOX.proof[c.slug].url} target="_blank" rel="noopener">{DROPBOX.proof[c.slug].label}: authorised agents ↗</a></>}</p>
              </div>
            )}

            <FaqList faqs={faqs} title={`FAQs: ${n} visa requirements`} />

            <div className="block glass">
              <h2 className="mt0">Next steps for your {n} visa</h2>
              <ul className="plain">
                <li><Link href={countryHref(c)}>{n} {sch(c) ? "visa" : "visit visa"} from Pakistan: fee, processing time and how to apply</Link></li>
                <li><Link href={consultantHref(c, "local")}>Get the file prepared by our {n} visa consultant in Islamabad</Link></li>
                <li><Link href={consultantHref(c, "best")}>How to choose {an(n)} visa consultant in Pakistan</Link></li>
                <li><Link href="/blog/bank-statement-for-visa-pakistan">Bank statement for a visa: what officers check</Link> · <Link href="/blog/cover-letter-for-visa">Cover letter guide</Link></li>
              </ul>
              {near.length > 0 && (
                <>
                  <h3>Requirements for nearby countries</h3>
                  <ul className="plain mb0">{near.map((o) => <li key={o.slug}><Link href={requirementsHref(o)}>{plainName(o)} visa requirements</Link></li>)}</ul>
                </>
              )}
            </div>
          </article>
          <aside className="aside">
            <ContactCard />
            <NetworkCard />
          </aside>
        </div>
      </section>
      <CtaBand title={`Have your ${n} documents checked`} seed={c.slug + "req"} />
      <JsonLd data={pageLd({ path: requirementsHref(c), name: `${n} visa requirements for Pakistanis`, description: answer, type: "Article" })} />
    </>
  );
}
