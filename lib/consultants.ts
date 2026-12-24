// Two extra pages per country, for two different search intents:
//   1. "<Country> visa consultant in Islamabad" -> local service page (who helps me, where, how much)
//   2. "<Country> visa consultant in Pakistan"  -> buyer's guide (how to choose an agent, fees, red flags)
// The country page (/countries/...) covers fees and process; /requirements/... owns the checklist.
//
// Rollout: Asia (Gulf, Middle East, Central, South, South-East and East Asia) and Europe
// (Schengen and the rest of Europe), plus the popular long-haul destinations and the
// drop-box countries. Africa, the Americas and Oceania follow in a later batch, per the
// programmatic-SEO guidance (publish in batches and watch indexing before expanding).
// To cover every country, set CONSULTANT_ROLLOUT to "all".
import { COUNTRIES, Country, ROUTE_LABEL, feeText, feePKR, lcFirst } from "./countries";
import { priceFor, priceText, includesOfficial } from "./prices";
import { SITE, fmtPKR, isDropbox, DROPBOX } from "./site";
import { an, type QA } from "./faqs";
import { schengenRatio, SCHENGEN_PK_TOTAL } from "./europe";

export const CONSULTANT_ROLLOUT = "asia-europe" as "asia-europe" | "all";
const FOCUS_REGIONS = ["gulf", "middle-east", "central-asia", "south-asia", "southeast-asia", "east-asia", "schengen", "europe"];

/** Countries covered by the consultant and requirements pages. */
export const REGION_FOCUS = (c: Country) =>
  CONSULTANT_ROLLOUT === "all" || FOCUS_REGIONS.includes(c.region) || !!c.popular || isDropbox(c.slug);

export const CONSULTANT_COUNTRIES: Country[] = COUNTRIES.filter((c) => !c.advisory && REGION_FOCUS(c));

export type ConsultantKind = "local" | "best";
export const localSlug = (c: Country) => `${c.slug}-visa-consultant-in-islamabad`;
export const bestSlug = (c: Country) => `best-${c.slug}-visa-consultants-in-pakistan`;
export const consultantHref = (c: Country, k: ConsultantKind) => `/consultants/${k === "local" ? localSlug(c) : bestSlug(c)}`;
export const hasConsultantPages = (c: Country) => CONSULTANT_COUNTRIES.some((x) => x.slug === c.slug);

export function consultantFor(slug: string): { c: Country; kind: ConsultantKind } | null {
  for (const c of CONSULTANT_COUNTRIES) {
    if (slug === localSlug(c)) return { c, kind: "local" };
    if (slug === bestSlug(c)) return { c, kind: "best" };
  }
  return null;
}

const online = (c: Country) => ["evisa", "eta", "voa", "visafree"].includes(c.route);
const visaWord = (c: Country) => (c.region === "schengen" ? "visa" : "visit visa");
const feeLine = (c: Country) => {
  const pkr = feePKR(c.fee);
  return c.fee ? `${feeText(c.fee)}${pkr ? ` (about ${fmtPKR(pkr)})` : ""}` : "no visa fee";
};

/** Questions people search for every destination (Google "People also ask" style). Our own answers. */
export function searchFaqs(c: Country): QA[] {
  const n = c.name;
  const sch = c.region === "schengen";
  return [
    {
      q: `How do I book ${an(n)} visa appointment in Pakistan?`,
      a: online(c)
        ? `There is no appointment for ${n}: the visa is ${ROUTE_LABEL[c.route].toLowerCase()}. You apply through ${lcFirst(c.applyAt)}.`
        : `Appointments are booked online for ${lcFirst(c.applyAt)}. Slots open in batches and fill quickly in peak season, so book as soon as your documents are ready. We book and track the appointment for you.`,
    },
    {
      q: `Can I apply for ${an(n)} visit visa online?`,
      a: online(c)
        ? `Yes. ${n} uses an online process for Pakistani passports. Apply only on the official portal (${new URL(c.portal).hostname}); look-alike websites charge extra.`
        : `Partly. The form${sch ? " and appointment booking are" : " is usually"} online, but the passport, documents${c.biometrics ? " and fingerprints" : ""} are submitted in person.`,
    },
    {
      q: `Is there a free ${n} visa for Pakistanis?`,
      a: !c.fee
        ? `${n} charges no visa fee to Pakistani passport holders, but you still need a valid passport, return ticket, hotel booking and funds.`
        : `No. The official fee is ${feeLine(c)}${sch ? "; only children under 6 are free" : ""}. Adverts for "free ${n} visas" or "free work visas" are scams. Never pay anyone who promises one.`,
    },
    {
      q: `What are the ${n} ${visaWord(c)} requirements from Pakistan?`,
      a: `A valid passport, photos, CNIC, ${online(c) ? "bookings and proof of funds" : "a 6-month bank statement with maintenance certificate, employment or business proof, flight and hotel reservations and a cover letter"}${sch ? ", plus EUR 30,000 travel medical insurance" : ""}. The full checklist by applicant type is on our ${n} visa requirements page.`,
    },
    {
      q: `What is the ${n} ${visaWord(c)} price from Pakistan?`,
      a: `The official fee is ${feeLine(c)}. ${includesOfficial(priceFor(c)) ? `Our all-inclusive price is ${priceText(priceFor(c)).replace(/^From/, "from")}, with the embassy fee already in it.` : `Our fee is fixed: ${priceText(priceFor(c)).replace(/^From/, "from")}, plus the official fee.`}${c.feeExtra ? ` ${c.feeExtra}` : ""}`,
    },
    {
      q: `What is the ${n} visa ratio from Pakistan in 2026?`,
      a: schengenRatio(c)
        ? `${schengenRatio(c)} Your own file (funds, job, travel history and a clear plan) is what decides your case.`
        : sch
        ? `Across all Schengen states, ${SCHENGEN_PK_TOTAL.refusal}% of applications lodged in Pakistan were refused in 2025 (European Commission data). The EU publishes Schengen statistics each year by consulate, and refusal rates for Pakistani applicants are well above the global average. No agency can honestly quote you a personal "${n} ratio": your own file (funds, job, travel history and a clear plan) is what decides it.`
        : `${n} does not publish an official approval ratio for Pakistani applicants. Be wary of agents quoting "98% ratios": approval depends on your own funds, job, ties and travel history, not on the agent.`,
    },
  ];
}

/** FAQs for the "<Country> visa consultant in Islamabad" page. */
export function localFaqs(c: Country): QA[] {
  const n = c.name;
  return [
    { q: `Where is your ${n} visa consultant office in Islamabad?`, a: `${SITE.address.street}, ${SITE.address.city}. Open ${SITE.hours}. You can also start on WhatsApp (${SITE.whatsapp}) without visiting.` },
    { q: `How long does ${an(n)} visa take from Islamabad?`, a: `${n} processing is ${c.processing.toLowerCase()} after submission. Add about ${online(c) ? "1–2" : "3–5"} working days for us to prepare the file${online(c) ? "" : ", plus appointment availability"}.` },
    { q: `Do you help clients in Rawalpindi and other cities with ${n} visas?`, a: `Yes. Rawalpindi clients usually visit our Blue Area office; clients elsewhere in Pakistan send documents on WhatsApp and courier originals only if needed.` },
    { q: `What does your ${n} visa service include?`, a: `A personal checklist, document review, form filling in your name, ${online(c) ? "online filing" : "appointment booking"}, cover letter, verifiable flight and hotel reservations${c.region === "schengen" ? ", Schengen insurance" : ""} and follow-up until the decision.` },
    ...(isDropbox(c.slug) ? [{ q: `Are you an authorised drop box for ${n}?`, a: `Yes, through our sister company ${DROPBOX.company}, an authorised visa drop box for ${n}.` }] : []),
    ...searchFaqs(c),
  ];
}

/** FAQs for the "Best <Country> visa consultants in Pakistan" page. */
export function bestFaqs(c: Country): QA[] {
  const n = c.name;
  return [
    { q: `Who is the best ${n} visa consultant in Pakistan?`, a: `The best one for you publishes its fees, files in your own name, explains ${n}'s rules in detail and never promises a guaranteed visa. Use the checklist on this page to compare any agent, including us.` },
    { q: `How much do ${n} visa agents charge in Pakistan?`, a: `Agency fees vary widely, so always ask for a written quote that separates the official fee (${feeLine(c)}) from the service fee. Ours is published: ${priceText(priceFor(c)).replace(/^From/, "from")}${includesOfficial(priceFor(c)) ? ", embassy fee included" : ""}.` },
    { q: `Do I need an agent for ${an(n)} visa?`, a: online(c) ? `Not necessarily: ${n} is ${ROUTE_LABEL[c.route].toLowerCase()}, and many travellers apply alone. An agent mainly helps with consistent bookings and documents.` : `It isn't required, but ${n} files are judged as a whole. A good consultant helps you avoid the document and consistency mistakes behind most refusals.` },
    { q: `Can any agent guarantee ${an(n)} visa?`, a: `No. Only the ${n} authorities decide. "Guaranteed" or "100% visa" claims are a red flag.` },
    ...searchFaqs(c),
  ];
}
