// "<Country> visa requirements for Pakistanis": one page per country that owns the
// document checklist. The country page (/countries/...) keeps fees, process and timing;
// the two consultant pages keep the service and the buyer's guide. Each page links to the
// other three instead of repeating them, so the four pages answer different searches.
import { COUNTRIES, Country, ROUTE_LABEL, lcFirst } from "./countries";
import { isDropbox, DROPBOX, SITE } from "./site";
import { an, hash, type QA } from "./faqs";
import { REGION_FOCUS } from "./consultants";
import { SCHENGEN_PK_2025 } from "./europe";

// Schengen states share one rulebook. Only those with their own Pakistan data (200+ applications
// a year, EU statistics) get a separate page; the small, represented states keep the full
// checklist on their country page instead of a near-copy here (thin-content safeguard).
// Same for destinations whose rules we still confirm case by case (`verify`).
export const REQUIREMENT_COUNTRIES: Country[] = COUNTRIES.filter(
  (c) => !c.advisory && REGION_FOCUS(c)
    && (c.region !== "schengen" || !!SCHENGEN_PK_2025[c.slug])
    // destinations still on default data ("verify") keep their checklist on the country page
    && (!c.verify || !!c.popular || isDropbox(c.slug)),
);

export const requirementsSlug = (c: Country) => `${c.slug}-visa-requirements-for-pakistani`;
export const requirementsHref = (c: Country) => `/requirements/${requirementsSlug(c)}`;
export const hasRequirementsPage = (c: Country) => REQUIREMENT_COUNTRIES.some((x) => x.slug === c.slug);
export const requirementsFor = (slug: string) => REQUIREMENT_COUNTRIES.find((c) => requirementsSlug(c) === slug) ?? null;

/** Country name without the bracketed note ("Indonesia (Bali)" -> "Indonesia"). */
export const plainName = (c: Country) => c.name.replace(/ \(.*\)/, "");
const SHORT: Record<string, string> = { "united-kingdom": "UK", "united-states": "USA", "united-arab-emirates": "UAE", "bosnia-and-herzegovina": "Bosnia", "czech-republic": "Czech" };
export const shortName = (c: Country) => SHORT[c.slug] ?? plainName(c);

export const isOnlineRoute = (c: Country) => ["evisa", "eta", "voa", "visafree"].includes(c.route);
const sch = (c: Country) => c.region === "schengen";
const english = (c: Country) => /english/i.test(c.language);

/** Photo rules where the mission publishes a fixed size; otherwise we say so honestly. */
const PHOTO: Record<string, string> = {
  "united-kingdom": "No paper photo for most applicants: your digital photo is taken at the visa centre during biometrics.",
  "united-states": "2 × 2 inches (51 × 51 mm), white background, uploaded with the DS-160 and taken within the last 6 months; no glasses.",
  canada: "50 × 70 mm for paper files; for online files the photo is captured with your biometrics.",
  australia: "35 × 45 mm, plain light background, taken within the last 6 months.",
  china: "33 × 48 mm, white background, head 28–33 mm tall, no glasses.",
  japan: "45 × 45 mm, plain background, taken within the last 6 months.",
  "south-korea": "35 × 45 mm, white background, taken within the last 6 months.",
  singapore: "35 × 45 mm digital photo, white background, taken within the last 3 months.",
  malaysia: "35 × 50 mm, white background, uploaded as a clear colour JPEG for the eVisa.",
  india: "Square colour photo (at least 2 × 2 inches), white background, uploaded as a JPEG.",
};
export function photoRule(c: Country) {
  if (PHOTO[c.slug]) return PHOTO[c.slug];
  if (sch(c)) return "35 × 45 mm, light plain background, face 70–80% of the photo (ICAO standard), taken within the last 6 months. Two copies for the file.";
  if (isOnlineRoute(c)) return `A recent colour photo on a white background, scanned or taken to the size and file limit the ${new URL(c.portal).hostname} form states.`;
  return "The size printed on the official form (most missions use 35 × 45 mm on a white background). We check the current size before printing.";
}

export function passportRule(c: Country) {
  return sch(c)
    ? "Valid at least 3 months after the date you leave the Schengen area, issued within the last 10 years, with 2 blank pages"
    : "Valid at least 6 months from the date you arrive, with 2 blank pages";
}

export function statementRule(c: Country) {
  if (c.route === "voa" || c.route === "visafree") return "Rarely checked in advance; immigration or the airline may ask to see funds, so carry a recent statement and a card";
  if (["evisa", "eta", "sponsor"].includes(c.route)) return "Last 3–6 months in your own name; a recent statement is usually enough";
  return "Last 6 months, stamped by the branch, plus a bank maintenance certificate dated within 7 days of submission";
}

/** Who needs to translate what. */
export function translationRule(c: Country) {
  if (english(c)) return `${plainName(c)} works in English, so Pakistani documents issued in English are accepted as they are. Urdu documents (Nikah Nama, FRC printouts, property papers) need a certified English translation.`;
  if (sch(c)) return `${plainName(c)}'s official language is ${c.language}, but the mission in Pakistan accepts documents in English. Translate anything issued in Urdu (Nikah Nama, property papers, court documents) into English through a certified translator; the mission tells you if it ever needs a ${c.language.split(/[,(]/)[0].trim()} translation.`;
  return `${plainName(c)} uses ${c.language}, but its visa system accepts English. Anything you hold only in Urdu needs a certified English translation; you never need to translate into ${c.language.split(/[,(]/)[0].trim()} for a visit visa.`;
}

export function insuranceRule(c: Country) {
  if (sch(c)) return "Compulsory: travel medical insurance with at least EUR 30,000 cover, valid in every Schengen state for the whole trip, including repatriation.";
  if (c.slug === "united-kingdom" || c.slug === "united-states" || c.slug === "canada") return "Not required for the application, but strongly advised: medical care for visitors is expensive and not covered by any state scheme.";
  if (c.region === "gulf") return "Not normally requested for a visit visa. Some airlines and sponsors ask for basic medical cover, so it is worth the small cost.";
  return "Not a fixed requirement for most applicants, but advised. Some officers ask for it if your stay is long or your funds are modest.";
}

const MISTAKES = [
  "Bank statement printed from the app instead of stamped by the branch",
  "Maintenance certificate older than the statement or dated after submission",
  "Employer letter without salary, leave dates or a signatory's contact number",
  "Hotel booking for fewer nights than the stay on the form",
  "Different spellings of your name across passport, CNIC and bookings",
  "Sponsor's CNIC missing, or no FRC to prove the relationship",
  "Photocopies of the passport missing old visas and stamps",
  "Cover letter that gives a different trip length from the bookings",
  "Translated documents with no translator's stamp or details",
  "Signing the form in a different signature from the passport",
];

/** Five common document mistakes, chosen per country, plus route-specific ones. */
export function documentMistakes(c: Country) {
  const k = hash(c.slug + "m");
  const out = [0, 1, 2, 3].map((i) => MISTAKES[(k + i * 3) % MISTAKES.length]);
  if (isOnlineRoute(c) && c.route !== "visafree" && c.route !== "voa") out.push(`Filing on an unofficial look-alike website instead of ${new URL(c.portal).hostname}`);
  if (sch(c)) out.push("Insurance that does not cover every Schengen state or ends before the return flight");
  if (c.interview) out.push("Documents in the file that you cannot explain at the interview");
  if (c.route === "sponsor") out.push("A sponsor's visa request that does not match your passport details letter for letter");
  return [...new Set(out)].slice(0, 6);
}

const pickN = <T,>(arr: T[], seed: string, n: number) => {
  const k = hash(seed) % arr.length;
  return [...arr.slice(k), ...arr.slice(0, k)].slice(0, n);
};

/** Questions people ask about the documents themselves; answered from the country's own data. */
export function requirementsFaqs(c: Country, docCount: number): QA[] {
  const n = plainName(c);
  const online = isOnlineRoute(c);
  const arrival = c.route === "voa" || c.route === "visafree";
  const core: QA[] = [
    { q: `What documents are required for ${an(n)} visa from Pakistan?`, a: `${docCount} core documents for every applicant (listed at the top of this page), then extra papers for your situation: employed, business owner, student, retired or child. ${online ? `${n} uses the ${ROUTE_LABEL[c.route].toLowerCase()} route, so most are uploaded as scans.` : "Bring originals plus one photocopy set."}` },
    { q: `How much bank balance is required for ${an(n)} visa?`, a: `Our guide for one adult is ${c.funds}. No fixed figure is published for every case; officers look at whether the balance covers the trip and whether it has built up normally.` },
    { q: `How many months of bank statement does ${n} need?`, a: `${statementRule(c)}.` },
    { q: `Is a bank maintenance certificate required for ${n}?`, a: online ? `Not usually for ${n}'s ${ROUTE_LABEL[c.route].toLowerCase()}. A recent statement in your name is normally enough.` : `Yes, in practice. Pakistani banks issue a maintenance (balance) certificate on letterhead; date it within 7 days of submission so it matches your statement.` },
    { q: `What passport validity does ${n} require?`, a: `${passportRule(c)}. Renew first if you are close to the limit: the date is checked at check-in in Pakistan as well as on arrival.` },
    { q: `What photo size is required for the ${n} visa?`, a: photoRule(c) },
    { q: `Is travel insurance required for ${n}?`, a: insuranceRule(c) },
    { q: `Can a relative in ${n} sponsor my visit?`, a: c.route === "sponsor" ? `On ${n}'s route the sponsor is a company or host in ${n} who files for you; family can sponsor if they hold the right residence status.` : `Yes. Add their invitation letter, a copy of their passport and ${n} residence permit, and proof of address. You still need to show your own ties to Pakistan.` },
    { q: `Do I need a hotel booking and return ticket before applying for ${n}?`, a: arrival ? `Yes: you show them to the airline in Pakistan and at immigration in ${n}. Use real, cancellable reservations.` : `You need reservations, not paid tickets. Use genuine, verifiable flight and hotel reservations that match the dates on your form; buy tickets after the visa is issued.` },
    { q: `Do my documents need to be translated for ${n}?`, a: translationRule(c) },
    { q: `Is an interview part of the ${n} requirements?`, a: c.interview ? `Yes. Expect a short interview about your job, funds and plan; every answer should match the documents you submitted.` : `Not normally. ${n} decides on the documents alone, which is why each one must be complete and consistent.` },
    { q: `Are fingerprints required for ${n}?`, a: c.biometrics ? `Yes. Biometrics are taken in person at ${lcFirst(c.applyAt)}.${sch(c) ? " Fingerprints given in the last 59 months may be reused." : ""}` : `No biometrics appointment is needed for ${n}'s ${ROUTE_LABEL[c.route].toLowerCase()}.` },
    ...(c.region === "gulf" ? [] : [{ q: `What are the ${n} visa requirements for Pakistanis living in the UAE, Saudi Arabia or Qatar?`, a: `The passport rules are the same, but you normally ${sch(c) ? "must apply in the country where you legally live, not in Pakistan" : online ? "apply online from where you live" : `apply through the ${n} mission or visa centre responsible for that country`}. Add your residence permit, a salary certificate or NOC from your employer, and statements from your Gulf bank account.` }]),
    { q: `Where can I check the official ${n} visa requirements?`, a: `On ${new URL(c.portal).hostname}, the official ${online ? "portal" : "source"} for ${n}. Applications are made through ${lcFirst(c.applyAt)}. We re-check the list every month (last ${SITE.feesCheckedOn}).` },
  ];
  const pool: QA[] = [
    { q: `Do I need a polio certificate to travel to ${n} from Pakistan?`, a: "Yes. Pakistan requires outbound travellers to carry a polio vaccination certificate, issued through NIMS. Get it at least 4 weeks before you fly if you need a fresh dose." },
    { q: `Can a housewife apply for ${an(n)} visa?`, a: `Yes, as a sponsored applicant: the husband's sponsorship letter, his bank statement${online ? "" : " and maintenance certificate"}, his employment or business proof, the Nikah Nama (with English translation) and the FRC.` },
    { q: `What documents does a child need for ${n}?`, a: `Own passport, B-Form or birth certificate, the FRC, and a consent letter with CNIC copy from any parent not travelling.${sch(c) ? " Schengen children also need their own insurance and a signed form from both parents." : ""}` },
    { q: `Do business owners need tax returns for ${n}?`, a: online ? `Not normally for ${n}. A business registration and a recent statement are usually enough.` : `Yes. Add FBR tax returns for the last 2 years, your NTN, the business registration and the business bank statement alongside your personal one.` },
    { q: `Can freelancers apply for ${an(n)} visa?`, a: `Yes. Show your PSEB registration if you have one, client contracts, Payoneer or bank statements showing regular inward remittances, and your tax returns.` },
    { q: `How recent must ${n} visa documents be?`, a: `Maintenance certificate: within 7 days. Employer letter and sponsor letters: within 30 days. Bank statement: running up to the week you apply. Photos: within 6 months.` },
    { q: `Can a first-time traveller meet the ${n} requirements?`, a: sch(c) || ["united-kingdom", "united-states", "canada", "australia", "japan", "south-korea"].includes(c.slug) ? `Yes, but the bar is higher. Strong ties to Pakistan (job, business, family) and a clean, steady bank history matter more without travel history. Some first-timers visit an easier country first.` : `Yes. ${n} is a common first trip for Pakistanis. Keep the plan short and simple and make sure every booking matches.` },
    { q: `Can I use a joint bank account for ${an(n)} visa?`, a: `Yes, if your name is on it. Add the other holder's CNIC and a short note on how the account is used; a joint account with a spouse or parent is common on ${n} files.` },
    { q: `Do I need property documents for ${n}?`, a: `They are optional but useful: a fard, registry or rent agreement shows ties to Pakistan. Include them if your job or business proof is light.` },
    { q: `Can I apply for ${n} with a new passport?`, a: `Yes. Attach your old passports too, or copies of their visa and stamp pages, so the officer can see your travel history.` },
    { q: `Do I have to declare a visa refused by another country?`, a: `Yes, if the ${n} form asks, and most do. Undeclared refusals found later are treated far more seriously than the refusal itself.` },
    { q: `Do retired applicants need different documents for ${n}?`, a: `Pension statements for the last 6 months, proof of other income such as rent or profit, and details of family staying in Pakistan replace the job letter.` },
    { q: `Should I submit originals or copies for ${n}?`, a: online ? `Scans for the ${ROUTE_LABEL[c.route].toLowerCase()}; carry the originals when you travel.` : `Originals of the passport and bank papers, plus one photocopy set of everything; other originals are shown and returned.` },
  ];
  // the data-driven questions on every page, plus a rotating set of general ones
  const out: QA[] = [...core, ...pickN(pool, c.slug + "faq", 7)];
  if (isDropbox(c.slug)) out.push({ q: `Can I submit my ${n} documents through you?`, a: `Yes. Our sister company ${DROPBOX.company} is an authorised drop box for ${n}, so we check the file and lodge it through the official channel.` });
  if (c.shortcut) out.push({ q: `Does a US, UK or Schengen visa change the ${n} requirements?`, a: c.shortcut });
  return out;
}
