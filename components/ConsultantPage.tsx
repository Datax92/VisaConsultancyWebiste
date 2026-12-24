import Link from "next/link";
import { priceFor, priceText, priceKind, includesOfficial } from "@/lib/prices";
import type { Country } from "@/lib/countries";
import { ROUTE_LABEL, feeText, feePKR, COUNTRIES, lcFirst } from "@/lib/countries";
import { countryHref } from "@/lib/routes";
import { SITE, fmtPKR, DROPBOX, isDropbox } from "@/lib/site";
import { pickBank, an, type QA } from "@/lib/faqs";
import { ConsultantKind, consultantHref, localFaqs, bestFaqs, CONSULTANT_COUNTRIES } from "@/lib/consultants";
import { Crumbs, FaqList, CtaBand, ContactCard, NetworkCard, JsonLd, flagUrl } from "./ui";
import { documents, refusals } from "./CountryPage";
import { pick } from "./CountryExtras";
import { pageLd } from "@/lib/schema";
import { requirementsHref, hasRequirementsPage } from "@/lib/requirements";

const online = (c: Country) => ["evisa", "eta", "voa", "visafree"].includes(c.route);
const sch = (c: Country) => c.region === "schengen";

export function consultantTitles(c: Country, kind: ConsultantKind) {
  const n = c.name.replace(/ \(.*\)/, "");
  return kind === "local"
    ? { h1: `${n} visa consultant in Islamabad`, crumb: `${n} visa consultant`, raw: `${n} Visa Consultant in Islamabad` }
    : { h1: `${n} visa consultant in Pakistan: how to choose the best one`, crumb: `${n} visa consultant in Pakistan`, raw: `${n} Visa Consultant in Pakistan` };
}

function QuickFacts({ c }: { c: Country }) {
  const pkr = feePKR(c.fee);
  return (
    <div className="qfacts glass">
      <div><small>Visa route</small><b>{ROUTE_LABEL[c.route]}</b></div>
      <div><small>Official fee</small><b>{feeText(c.fee)}{pkr ? ` ≈ ${fmtPKR(pkr)}` : ""}</b></div>
      <div><small>Processing</small><b>{c.processing}</b></div>
      <div><small>{priceKind(priceFor(c))}</small><b>{priceText(priceFor(c))}</b></div>
    </div>
  );
}

/** Country-specific data block: keeps every page distinct. */
function TripFacts({ c, title }: { c: Country; title: string }) {
  const rows: [string, string][] = [
    ["Capital", c.capital], ["Currency", c.currency], ["Language", c.language],
    ["Flight from Pakistan", c.flight], ["Best time to visit", c.bestTime],
    ["Popular places", c.places.join(", ")], ["Suggested funds", c.funds],
    ["Length of stay", c.stay], ["Official portal", new URL(c.portal).hostname],
  ];
  return (
    <div className="block glass">
      <h2 className="mt0">{title}</h2>
      <p>{c.intro}</p>
      <div className="tbl-wrap"><table className="tbl"><tbody>{rows.map(([a, b]) => <tr key={a}><td><b>{a}</b></td><td>{b}</td></tr>)}</tbody></table></div>
      {c.extraDocs && c.extraDocs.length > 0 && hasRequirementsPage(c) && (
        <p className="small mb0">{c.name} also asks for {c.extraDocs.length} document{c.extraDocs.length > 1 ? "s" : ""} most countries don't: see the <Link href={requirementsHref(c)}>{c.name.replace(/ \(.*\)/, "")} visa requirements</Link>.</p>
      )}
    </div>
  );
}

function Local({ c }: { c: Country }) {
  const n = c.name;
  const p = priceFor(c);
  const services = [
    `${n} visa form filled in your own name and email`,
    online(c) ? `Online filing on ${new URL(c.portal).hostname}, with you on a video call if you prefer` : `Appointment booking at ${lcFirst(c.applyAt)}`,
    "Bank statement and maintenance-certificate review before you submit",
    "Cover letter and a day-by-day itinerary that match your bookings",
    "Verifiable flight and hotel reservations (not fake tickets)",
    sch(c) ? "Schengen travel insurance with EUR 30,000+ cover" : "Travel insurance if needed",
    ...(c.interview ? ["Mock interview before your embassy interview"] : []),
    "Follow-up until the decision, then air tickets if you want them",
  ];
  const timeline: [string, string][] = [
    ["Day 1", "Send your passport's first page and travel dates on WhatsApp; get a personal checklist and written quote"],
    [online(c) ? "Day 1–2" : "Days 2–5", online(c) ? "We check documents and file the application" : "We check your documents and cover letter, fill in the form in your name, make genuine bookings and book the appointment"],
    ...(online(c) ? [] : [["Appointment", `Submission${c.biometrics ? " and biometrics" : ""} at ${lcFirst(c.applyAt)}`] as [string, string]]),
    ["Decision", `${c.processing} (set by ${n}, not by us)`],
  ];
  return (
    <>
      <div className="block glass">
        <h2 className="mt0">{n} visa services in Islamabad</h2>
        <p>
          We prepare {n} {sch(c) ? "Schengen" : "visit"} visa files for Pakistani passport holders from our office at {SITE.address.street}, {SITE.address.city}.
          {" "}{n} uses the <b>{ROUTE_LABEL[c.route].toLowerCase()}</b> route{online(c) ? ", so most of the work is getting the details and bookings exactly right" : ", so the whole file is judged together: money, job, bookings and purpose"}.
          {isDropbox(c.slug) && <> Applications are lodged through our sister company {DROPBOX.company}, an <b>authorised drop box for {n}</b>.</>}
        </p>
        <ul>{services.map((s) => <li key={s}>{s}</li>)}</ul>
      </div>

      <TripFacts c={c} title={`${n} at a glance for Islamabad travellers`} />

      <div className="block glass">
        <h2 className="mt0">How your {n} application works with us</h2>
        <div className="tbl-wrap"><table className="tbl"><tbody>{timeline.map(([a, b]) => <tr key={a}><td><b>{a}</b></td><td>{b}</td></tr>)}</tbody></table></div>
      </div>

      <div className="block glass">
        <h2 className="mt0">Your first visit to our office for {n}</h2>
        <p>
          You don't need a complete file to start. For the first meeting, bring your passport{online(c) ? "" : " (and old passports with visas)"}, your CNIC and whatever financial papers you already have{online(c) ? "" : ", such as your bank statement and job or business proof"}.
          We read them in front of you, tell you what is missing and give you a written checklist for your profile, so nothing is collected twice.
        </p>
        <p className="small mb0">The full {n} checklist, by applicant type, is on our <Link href={hasRequirementsPage(c) ? requirementsHref(c) : countryHref(c)}>{n} visa requirements for Pakistanis</Link> page.</p>
      </div>

      <div className="block glass">
        <h2 className="mt0">{n} visa consultancy fees in Islamabad</h2>
        <div className="tbl-wrap"><table className="tbl">
          <thead><tr><th>Item</th><th>Price</th><th>Notes</th></tr></thead>
          <tbody>
            <tr><td><b>{priceKind(p)}</b></td><td><b>{priceText(p)}</b></td><td>{includesOfficial(p) ? `Embassy fee and our processing fee in one price` : `Form, cover letter, bookings${online(c) ? "" : ", appointment"} and file check`}</td></tr>
            {p.options?.map((o) => <tr key={o.name}><td>{o.name}</td><td>{o.pkr ? fmtPKR(o.pkr) : o.usd ? `USD ${o.usd}` : o.note}</td><td>{includesOfficial(p) ? "All-inclusive" : ""}</td></tr>)}
            <tr><td>Official {n} fee</td><td>{feeText(c.fee)}</td><td>{includesOfficial(p) ? "Already included in our price" : `Paid to the ${n} authorities or visa centre, separately`}</td></tr>
          </tbody>
        </table></div>
      </div>

      <div className="block glass">
        <h2 className="mt0">Why Islamabad applicants choose us for {n}</h2>
        <ul>
          <li><b>A real office:</b> {SITE.address.street}, open {SITE.hours}.</li>
          <li><b>Published prices:</b> the price above is the price you pay{includesOfficial(p) ? `, with the official ${n} fee already included` : `; the official ${n} fee is shown separately`}.</li>
          <li><b>Your account, your name:</b> every form uses your own email, so you keep control.</li>
          <li><b>Honest advice:</b> if your profile is weak for {n} right now, we tell you before you spend money.</li>
        </ul>
        <p className="mb0"><b>Our tip for {n}:</b> {c.tip}</p>
      </div>
    </>
  );
}

function Best({ c }: { c: Country }) {
  const n = c.name;
  const criteria = [
    ["Physical office you can visit", "Check the address on Google Maps and visit before paying."],
    ["Published, written fees", `The quote should be in writing and say whether the official ${n} fee (${feeText(c.fee)}) is included.`],
    ["Files in your own name", "The application account should use your email, not the agent's."],
    [`Knows ${n}'s specific rules`, sch(c) ? "Main-destination rule, EUR 30,000 insurance, 90/180 days." : `Route (${ROUTE_LABEL[c.route].toLowerCase()}), processing time (${c.processing.toLowerCase()}) and stay (${c.stay.toLowerCase()}).`],
    ["Verifiable bookings only", "Real reservations with a checkable reference, never edited PDFs."],
    ["No guarantees", `Nobody can promise ${an(n)} visa; the authorities decide.`],
    ["Explains refusals", "A good agent can read a refusal letter and tell you exactly what to fix."],
    ["Clear timeline", "Written steps and dates, including when the appointment is."],
  ];
  const redFlags = [
    `"100% guaranteed ${n} visa" or "visa ratio 98%"`,
    `"Free ${n} visa" or "free work visa" adverts`,
    "Offers to \"arrange\" a bank balance or statement",
    "Asking you to pay the full amount before seeing a checklist",
    "Refusing to tell you which documents are submitted in your name",
    "Claims of \"inside contacts\" at the embassy",
  ];
  const questions = pick([
    `Which ${n} visa type will you apply for, and why?`,
    "Will the application be in my name and email?",
    "What exactly is your fee, and what does it include?",
    `What will the official ${n} fee and centre charges be?`,
    "Can I see the documents before they are submitted?",
    "What happens if the visa is refused?",
    "Are the flight and hotel reservations verifiable?",
    "How long will each step take?",
    "Who will handle my file, and how do I reach them?",
  ], c.slug + "q", 7);
  const others = CONSULTANT_COUNTRIES.filter((x) => x.region === c.region && x.slug !== c.slug).slice(0, 6);
  return (
    <>
      <div className="block glass">
        <h2 className="mt0">What a good {n} visa consultant actually does</h2>
        <p>
          A consultant can't change {n}'s rules or influence the decision. What they can do is make sure your file is complete, consistent and honest, which is where most Pakistani applications fail. For {n}, the common problems we see are:
        </p>
        <ul>{refusals(c).slice(0, 5).map((r) => <li key={r}>{r}</li>)}</ul>
        <p className="mb0"><b>A test question for any agent:</b> ask for their advice on this point: &ldquo;{c.tip}&rdquo; A good consultant will already know it.</p>
      </div>

      <TripFacts c={c} title={`What your ${n} agent should already know`} />

      <div className="block glass">
        <h2 className="mt0">8 things to check before choosing {an(n)} visa agent</h2>
        <div className="tbl-wrap"><table className="tbl">
          <thead><tr><th>Check</th><th>What to look for</th></tr></thead>
          <tbody>{criteria.map(([a, b]) => <tr key={a}><td><b>{a}</b></td><td>{b}</td></tr>)}</tbody>
        </table></div>
      </div>

      <div className="block glass notice-warn">
        <h2 className="mt0">Red flags: walk away if you hear these</h2>
        <ul className="mb0 x-list">{redFlags.map((r) => <li key={r}>{r}</li>)}</ul>
      </div>

      <div className="block glass">
        <h2 className="mt0">Questions to ask any {n} visa agent</h2>
        <ol className="tips">{questions.map((q) => <li key={q}>{q}</li>)}</ol>
      </div>

      <div className="block glass">
        <h2 className="mt0">{n} visa: doing it yourself vs using a consultant</h2>
        <div className="tbl-wrap"><table className="tbl">
          <thead><tr><th></th><th>Apply yourself</th><th>With a consultant</th></tr></thead>
          <tbody>
            <tr><td>Official fee</td><td>{feeText(c.fee)}</td><td>{feeText(c.fee)} (same)</td></tr>
            <tr><td>Service fee</td><td>None</td><td>{priceText(priceFor(c))} with us{includesOfficial(priceFor(c)) ? " (embassy fee included)" : ""}</td></tr>
            <tr><td>Best for</td><td>{online(c) ? "Experienced travellers with simple finances" : "Frequent travellers who know the process"}</td><td>First-time applicants, families, past refusals, business owners</td></tr>
            <tr><td>Main risk</td><td>Inconsistent documents or the wrong visa type</td><td>Choosing an agent who over-promises</td></tr>
          </tbody>
        </table></div>
      </div>

      <div className="block glass">
        <h2 className="mt0">Where Visa Consultancy fits</h2>
        <p>
          We're a Blue Area, Islamabad consultancy with published prices ({priceText(priceFor(c)).replace(/^From/, "from")} for {n}), applications filed in your own name, and no guarantees.
          {isDropbox(c.slug) && <> For {n}, files go through {DROPBOX.company}, an authorised drop box.</>}
          {" "}Ask us anything on the checklist above before you pay.
        </p>
        <p className="mb0">
          <Link href={consultantHref(c, "local")}>{n} visa consultant in Islamabad →</Link> · <Link href={countryHref(c)}>{n} visa fee and process →</Link>
        </p>
      </div>

      {others.length > 0 && (
        <div className="block glass">
          <h2 className="mt0">Choosing a consultant for nearby destinations</h2>
          <ul className="plain">{others.map((o) => <li key={o.slug}><Link href={consultantHref(o, "best")}>{o.name.replace(/ \(.*\)/, "")} visa consultant in Pakistan</Link></li>)}</ul>
        </div>
      )}
    </>
  );
}

export function ConsultantPage({ c, kind }: { c: Country; kind: ConsultantKind }) {
  const t = consultantTitles(c, kind);
  const n = c.name;
  const base = kind === "local" ? localFaqs(c) : bestFaqs(c);
  const faqs: QA[] = [...base, ...pickBank(kind === "local" ? ["agency", "documents"] : ["agency", "refusals"], 20, c.slug + kind)].filter((q, i, a) => a.findIndex((x) => x.q === q.q) === i).slice(0, 24);
  const lead = kind === "local"
    ? `Expert ${n} ${sch(c) ? "Schengen" : "visit"} visa help from our office in Blue Area, Islamabad: checklist, ${online(c) ? "online filing" : "appointment booking"}, file preparation and verifiable bookings at a fixed, published price.`
    : `How to pick a ${n} visa agent in Pakistan you can trust: what a good consultant does, 8 things to check, red flags, real costs, and where we fit, written so you can judge any agency, including us.`;
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <Crumbs items={[{ name: "Consultants", href: "/consultants" }, { name: t.crumb }]} />
          <span className="eyebrow"><img src={flagUrl(c.code, 40)} alt="" width={20} height={14} style={{ borderRadius: 3 }} /> {kind === "local" ? "Blue Area, Islamabad" : "Buyer's guide"} · {SITE.feesCheckedOn}</span>
          <h1 style={{ maxWidth: 980 }}>{t.h1} <span className="h1-year">2026-27</span></h1>
          <p className="lead" style={{ maxWidth: 820 }}>{lead}</p>
          <div className="btn-row">
            <a className="btn btn-wa" href={`${SITE.whatsappHref}?text=${encodeURIComponent(`Hi, I need help with ${an(n)} visa.`)}`}>Talk to {an(n)} visa expert</a>
            <Link className="btn btn-ghost" href="/tools/profile-assessment">Free profile check</Link>
            <a className="btn btn-ghost" href={SITE.phoneHref}>Call {SITE.phone}</a>
          </div>
          <QuickFacts c={c} />
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="wrap layout">
          <article className="prose">
            {kind === "local" ? <Local c={c} /> : <Best c={c} />}
            <FaqList faqs={faqs} title={`FAQs: ${t.raw}`} />
            <div className="block glass">
              <h2 className="mt0">More about {n}</h2>
              <ul className="plain">
                <li><Link href={countryHref(c)}>{n} {sch(c) ? "visa" : "visit visa"} from Pakistan: fee, processing and how to apply</Link></li>
                {hasRequirementsPage(c) && <li><Link href={requirementsHref(c)}>{n} visa requirements for Pakistanis: documents by applicant type</Link></li>}
                <li><Link href={consultantHref(c, kind === "local" ? "best" : "local")}>{kind === "local" ? `${n} visa consultant in Pakistan: how to choose` : `${n} visa consultant in Islamabad`}</Link></li>
                <li><Link href="/locations/visa-consultant-in-islamabad">Visa consultant in Islamabad</Link> · <Link href="/locations/visa-consultant-in-rawalpindi">Rawalpindi</Link></li>
                <li><Link href="/consultants">Visa consultants for every destination</Link></li>
              </ul>
            </div>
          </article>
          <aside className="aside">
            <ContactCard />
            <NetworkCard />
          </aside>
        </div>
      </section>
      <CtaBand title={`Start your ${n} visa today`} seed={c.slug + kind} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Service",
        name: t.raw, serviceType: `${n} visa consultancy`, areaServed: kind === "local" ? "Islamabad, Rawalpindi" : "Pakistan",
        provider: { "@id": `${SITE.url}/#business` },
        offers: { "@type": "Offer", priceCurrency: "PKR", price: priceFor(c).pkr, description: `${n} visa, ${priceKind(priceFor(c)).toLowerCase()}` },
      }} />
      <JsonLd data={pageLd({ path: consultantHref(c, kind), name: t.raw, description: lead })} />
    </>
  );
}

export const consultantCountries = () => CONSULTANT_COUNTRIES;
export const allCountriesCount = COUNTRIES.length;
