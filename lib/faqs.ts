import { Country, feeText, feePKR, ROUTE_LABEL, REGION_LABEL, COUNTRIES, pageSlug, lcFirst } from "./countries";
import { priceFor, priceText, includesOfficial } from "./prices";
import { DROPBOX, isDropbox, SITE, fmtPKR } from "./site";

export type QA = { q: string; a: string };

/** Stable small hash so each page gets its own (repeatable) mix. */
export function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return Math.abs(h);
}
const pick = <T,>(arr: T[], seed: string) => arr[hash(seed) % arr.length];
function rotate<T>(arr: T[], seed: string) {
  const k = hash(seed) % (arr.length || 1);
  return [...arr.slice(k), ...arr.slice(0, k)];
}

const needsVisa = (c: Country) => c.route !== "visafree";
const online = (c: Country) => c.route === "evisa" || c.route === "eta";
const arrival = (c: Country) => c.route === "voa" || c.route === "visafree";
const host = (c: Country) => new URL(c.portal).hostname;
const neighbours = (c: Country) => COUNTRIES.filter((x) => x.region === c.region && x.slug !== c.slug);

function feeLine(c: Country) {
  if (!c.fee) return `There is no visa fee for Pakistani passport holders${c.feeExtra ? ` — but note: ${c.feeExtra}` : "."}`;
  if (c.fee.cur === "VAR") return `The visa fee for ${c.name} is set by the embassy and changes from time to time, so we confirm the exact amount for your passport and visa type before you apply. Our own service fee is fixed and quoted separately.`;
  const pkr = feePKR(c.fee);
  return `The official fee is about ${feeText(c.fee)}${pkr ? ` (≈ ${fmtPKR(pkr)} at indicative rates)` : ""} for the ${c.fee.label?.toLowerCase() ?? "visa"}.${c.feeExtra ? " " + c.feeExtra : ""} Last checked ${SITE.feesCheckedOn}; confirm on ${host(c)} before paying.`;
}

/** Country-specific FAQs: every answer uses this country's own data. */
function specific(c: Country): QA[] {
  const n = c.name;
  const p = priceFor(c);
  const nb = neighbours(c);
  const out: QA[] = [
    {
      q: `Do Pakistani citizens need a visa for ${n}?`,
      a: needsVisa(c)
        ? `Yes. Pakistani passport holders need a ${ROUTE_LABEL[c.route].toLowerCase()} for ${n}. ${c.shortcut ?? ""}`.trim()
        : `No visa is needed in advance — ${n} lets Pakistani passport holders in visa-free (${c.stay.toLowerCase()}). A valid passport, return ticket and proof of funds are still checked at the border.`,
    },
    { q: `What is the ${n} visit visa price (fee) from Pakistan in 2026-27?`, a: feeLine(c) },
    { q: `How much does Visa Consultancy charge for ${an(n)} visa?`, a: c.advisory
      ? `Nothing: we don't file leisure visas for ${n} while the travel advisory applies. If you have an urgent family or official reason to travel, message us and we'll point you to the right official channel.`
      : includesOfficial(p)
        ? `${priceText(p)} for ${n}, all-inclusive: the embassy fee and our processing fee are both in this one price, with no separate packages.${p.options ? ` Other options: ${p.options.filter((o) => o.pkr || o.usd).map((o) => `${o.name} ${o.pkr ? fmtPKR(o.pkr) : `USD ${o.usd}`}`).join("; ")}.` : ""}`
        : `${priceText(p)} for ${n}. ${p.kind === "file" ? "This is our visa file processing price" : "This is our service fee"}; the official ${c.fee ? (c.fee.cur === "VAR" ? "fee (set by the embassy)" : `fee of about ${feeText(c.fee)}`) : "entry costs"} is paid separately.` },
    { q: `How long does ${an(n)} visa take from Pakistan?`, a: `Typical processing: ${c.processing}. For ${n} we suggest starting ${c.tier === "D" ? "10–12 weeks" : c.tier === "C" ? "6–8 weeks" : c.tier === "B" ? "4–5 weeks" : "2–3 weeks"} before your flight${c.bestTime ? `, earlier for the busy ${c.bestTime.split(/[;,(]/)[0].trim()} season` : ""}.` },
    { q: `How long can Pakistanis stay in ${n}?`, a: `${c.stay}. Overstaying in ${n} can bring fines, deportation and refusals elsewhere — immigration systems share travel history.` },
    { q: `Where do Pakistanis apply for ${an(n)} visa?`, a: `${c.applyAt}. Official portal: ${c.portal}` },
    { q: `How much bank balance is needed for ${an(n)} visit visa?`, a: `There's rarely an official minimum; our working guide for ${n} is ${c.funds}. Officers look at the pattern — regular income and normal spending — not just the closing balance.` },
    {
      q: `Is there an interview or biometrics for ${n}?`,
      a: `${c.interview ? `Yes, ${n} interviews most Pakistani applicants — ask us for a mock interview before yours.` : `Usually no interview for ${n}.`} ${c.biometrics ? "Fingerprints and a photo are taken when you submit." : "No biometrics are needed before travel."}`,
    },
    {
      q: `Can I apply for ${an(n)} visa online?`,
      a: online(c)
        ? `Yes — fully online at ${host(c)}. Avoid look-alike sites that charge several times the real fee.`
        : arrival(c)
          ? `There's nothing to file in advance in most cases; entry is granted on arrival. Carry printed bookings and funds.`
          : `Partly. Forms start online, but documents ${c.biometrics ? "and biometrics " : ""}are submitted in person: ${c.applyAt.split(/[,(]/)[0]}.`,
    },
    { q: `What's the best time to visit ${n} from Pakistan?`, a: `${c.bestTime}. ${c.tier === "C" || c.tier === "D" ? "Appointments for peak months go quickly, so apply early." : "Flights get pricier around Eid and school holidays — book early."}` },
    { q: `How long is the flight from Pakistan to ${n}?`, a: `${c.flight}. We hold verifiable reservations for your visa file and ticket at IATA fares once the visa is issued.` },
    { q: `What are the must-see places in ${n}?`, a: `Our travellers' favourites: ${c.places.join(", ")}. Naming specific places in your itinerary shows genuine tourist intent.` },
    { q: `What currency and language does ${n} use?`, a: `Currency: ${c.currency}. Language: ${c.language}. Capital: ${c.capital}.` },
    { q: `What's the most common mistake on ${n} applications?`, a: c.tip },
  ];
  if (nb.length) out.push({ q: `Can I combine ${n} with nearby countries?`, a: `Yes — popular combinations from our ${REGION_LABEL[c.region]} list include ${nb.slice(0, 3).map((x) => x.name).join(", ")}. ${c.region === "schengen" ? "One Schengen visa covers them all." : "Each needs its own visa unless stated, so plan both files together."}` });
  if (c.extraDocs?.length) out.push({ q: `Which documents are specific to ${n}?`, a: `On top of the standard file: ${c.extraDocs.join("; ")}.` });
  if (c.shortcut) out.push({ q: `Can I visit ${n} without a separate visa if I hold a US, UK or Schengen visa?`, a: c.shortcut });
  if (c.feeExtra) out.push({ q: `Are there any extra charges for ${n} besides the visa fee?`, a: c.feeExtra });
  if (c.region === "schengen") {
    out.push(
      { q: `Is ${n} the right Schengen country to apply to?`, a: `Apply to ${n} only if it's where you'll spend the most nights, or your first entry when nights are equal. Otherwise apply to your main destination — the wrong mission is a classic refusal reason.` },
      { q: `What do children pay for ${an(n)} Schengen visa?`, a: "Children under 6: free. Ages 6–11: EUR 45. Each child needs a separate application with B-Form/FRC and parental consent if a parent isn't travelling." },
      { q: `Can I apply for ${an(n)} visa online from Pakistan?`, a: `Partly. The form and appointment booking are online, but you submit the file and give fingerprints in person at ${lcFirst(c.applyAt)}.` },
      { q: `Is the ${n} visa open in Pakistan in 2026-27?`, a: `Yes. ${n} is accepting short-stay Schengen applications from Pakistan. Appointment availability changes week to week, so check the calendar before you fix travel dates.` },
      { q: `Can I visit other Schengen countries on ${an(n)} visa?`, a: `Yes, within the 90/180-day limit, as long as ${n} is your main destination (most nights) or your first entry when nights are equal.` },
      { q: `Is travel insurance mandatory for ${an(n)} visa?`, a: "Yes. You need travel medical insurance with at least EUR 30,000 cover, valid in every Schengen state for the full trip." },
    );
  }
  if (c.region === "gulf") out.push({ q: `Can women travel to ${n} on their own?`, a: `Adult women can travel independently on a visit visa to ${n}. Rules for under-18s and for Umrah differ — ask us for the current position.` });
  if (c.route === "sponsor") out.push({ q: `Who sponsors ${an(n)} visit visa?`, a: "A licensed company, hotel or airline — or for some visas a resident relative. We file through licensed partners so the sponsor is verifiable." });
  return out;
}

/** Generic questions, each with several phrasings — rotated per country. */
/** "a Germany" / "an Italy" */
// "a United Kingdom / UAE / Ukraine / Uganda / Uruguay visa": vowel letter, consonant sound
export const an = (n: string) => (/^[AEIOU]/i.test(n) && !/^(Uni|UAE|UK|US|Ukr|Uga|Uru|Eu)/.test(n) ? `an ${n}` : `a ${n}`);

function generic(c: Country): QA[] {
  const n = c.name;
  const s = c.slug;
  const pool: QA[] = [
    {
      q: `What documents do Pakistanis need for ${n}?`,
      a: pick([
        `The core file is your passport (6+ months valid), photos, CNIC, a 6-month bank statement with maintenance certificate, job or business proof, return reservation and hotel booking. The full ${n} checklist is above.`,
        `Start with passport, CNIC and photos; add six months of bank statements, proof of employment or business, and your flight and hotel reservations. See the ${n} checklist on this page for extras.`,
        `Passport and CNIC, recent photos, financial proof (6 months' statement), employment/business evidence and travel bookings form the base of ${an(n)} file — our checklist above lists the rest.`,
      ], s + "docs"),
    },
    {
      q: `Why are ${n} visas refused for Pakistani applicants?`,
      a: pick([
        `Mostly unexplained bank deposits, weak employment proof, bookings that don't match the form, and a vague purpose of visit.`,
        `In our files the usual culprits are 'parked' money in the account, employer letters without leave dates, and itineraries that don't add up.`,
        `Inconsistent dates across documents, finances without a clear source and thin ties to Pakistan cause most ${n} refusals we review.`,
      ], s + "ref"),
    },
    {
      q: `Can I reapply for ${n} after a refusal?`,
      a: pick([
        `Yes — usually straight away. But fix each reason in the refusal letter first; the same file normally gets the same answer.`,
        `There's normally no waiting period. Reapply only when the new file answers the refusal reasons with evidence, and declare the earlier refusal.`,
        `You can, but treat the refusal letter as a to-do list. We offer a refusal review before you spend another fee.`,
      ], s + "re"),
    },
    {
      q: `Is a polio certificate needed to travel to ${n}?`,
      a: pick([
        `Yes, for leaving Pakistan: carry the NIMS polio vaccination certificate. Get it a few weeks before departure.`,
        `Pakistan requires outbound travellers to hold a polio certificate (issued via NIMS), and it may be checked at check-in.`,
      ], s + "polio"),
    },
    {
      q: `Do I need travel insurance for ${n}?`,
      a: c.region === "schengen"
        ? "Yes — minimum EUR 30,000 medical cover valid across Schengen for your entire stay."
        : pick([
            `It's ${c.region === "gulf" ? "often bundled with the visa" : "strongly recommended and sometimes requested"}. We arrange cover from about PKR 3,000 for short trips.`,
            `Recommended for ${n}: medical bills abroad are expensive. Short-trip cover starts at roughly PKR 3,000.`,
          ], s + "ins"),
    },
    {
      q: `Can my family travel to ${n} on visit visas?`,
      a: pick([
        `Yes. Every family member needs their own application. Children need a B-Form/FRC, and a consent letter if one parent isn't travelling.`,
        `Families apply together but each person files separately. Add the FRC to show relationships; minors need both parents' consent.`,
      ], s + "fam"),
    },
    {
      q: `Can I work in ${n} on a visit visa?`,
      a: pick([
        "No. Visit visas don't permit employment, and working on one risks deportation and long bans.",
        "No — visitor status excludes work. Ask us about the correct work-visa route if you have a job offer.",
      ], s + "work"),
    },
    {
      q: `Can government employees get ${an(n)} visa?`,
      a: pick([
        "Yes. Attach a departmental NOC and leave sanction — among the strongest proofs that you'll return.",
        "Yes, and their files are often strong: include the NOC, leave approval and service card copy.",
      ], s + "gov"),
    },
    {
      q: `Is ${an(n)} visa guaranteed through an agent?`,
      a: pick([
        `No. Only the ${n} authorities decide. A good consultant improves your file; nobody can guarantee the outcome.`,
        `No one can guarantee it — treat '100% visa' promises as a red flag.`,
      ], s + "guar"),
    },
    {
      q: `How do I start my ${n} visa with Visa Consultancy?`,
      a: c.advisory ? `We are not taking leisure applications for ${n} while the advisory applies. For any other destination, send your passport's first page and travel dates on WhatsApp (${SITE.whatsapp}).` : `Send your passport's first page and travel dates on WhatsApp (${SITE.whatsapp}) or visit ${SITE.address.street}, ${SITE.address.city}. You'll get a personal ${n} checklist and a written quote.`,
    },
    {
      q: `Do I need a confirmed ticket and hotel for ${n}?`,
      a: pick([
        "A confirmed reservation is enough for the application — buy the actual ticket once the visa is issued.",
        "For the file, verifiable reservations work, and we arrange them as part of your file.",
      ], s + "tkt"),
    },
    {
      q: `Can I get ${an(n)} visa with no travel history?`,
      a: pick([
        `Yes, many first-time travellers get ${n} visas. Without stamps to rely on, the rest of the file has to be stronger: a steady bank statement, a clear job or business, and a simple, believable itinerary.`,
        `No travel history isn't a refusal reason on its own. Officers look harder at funds and ties instead, so make those documents complete and consistent.`,
        `It's possible. A short trip to an e-Visa country first builds history, but a well-documented first application for ${n} can succeed on its own.`,
      ], s + "nohist"),
    },
    {
      q: `Can I use an arranged or edited bank statement for ${n}?`,
      a: pick([
        `Never. Embassies verify statements with banks, and a fake one leads to refusal and can be recorded against you for years. We only work with genuine statements.`,
        `No. "Arranged" balances and edited PDFs are a common reason for refusals and bans. If your balance is low, we'll help you plan the trip around your real finances.`,
      ], s + "fake"),
    },
    {
      q: `Can I extend my stay in ${n}?`,
      a: pick([
        `Sometimes, through ${n}'s immigration department before your permitted stay ends. Extensions aren't guaranteed, so apply for the stay you actually need.`,
        `Extensions are possible in some cases, but they're handled inside ${n} and are discretionary. Overstaying even a day can lead to fines and bans.`,
      ], s + "ext"),
    },
    {
      q: `How early should I apply for ${an(n)} visa?`,
      a: ["evisa", "eta", "voa", "visafree"].includes(c.route)
        ? `About 3–4 weeks before travel is comfortable for ${n}: enough time for processing plus a buffer if anything needs correcting.`
        : `Start 6–8 weeks before travel for ${n}, and earlier in peak season, so you have time for appointments, processing and any extra document requests.`,
    },
  ];
  return rotate(pool, s).slice(0, 11);
}

/** 24–30 FAQs per country: specific first, then a rotated mix of generic ones. */
export function countryFaqs(c: Country): QA[] {
  const sp = specific(c);
  if (isDropbox(c.slug)) sp.unshift({ q: `Are you an authorised drop box for ${c.name} visas?`, a: `Yes. Our sister company ${DROPBOX.company} is an authorised visa drop box for ${c.name}, so your application is lodged through an authorised channel, not passed between sub-agents. Message us on WhatsApp (${SITE.whatsapp}) to start.` });
  const ge = generic(c);
  return [...sp, ...ge].slice(0, 30);
}

/** Generic FAQ bank for non-country pages (topic-tagged). */
export const FAQ_BANK: Record<string, QA[]> = {
  general: [
    { q: "What is a visit visa?", a: "A visit visa allows short stays for tourism, family visits or business meetings. It does not allow work or long-term study, and it is granted for a fixed number of days." },
    { q: "What's the difference between an eVisa and a sticker visa?", a: "An eVisa is issued online as a PDF linked to your passport. A sticker visa is printed and fixed in your passport, which means submitting the passport at an embassy or visa centre." },
    { q: "How early should I apply for a visit visa?", a: "For eVisas, 3–4 weeks before travel is comfortable. For Schengen and UK, allow 6–8 weeks. For USA, Canada, Australia and New Zealand, start 3 months or more ahead." },
    { q: "How long must my passport be valid?", a: "At least 6 months beyond your return date for most countries, with at least two blank pages." },
    { q: "Can I apply for two countries' visas at the same time?", a: "For eVisas, yes. For sticker visas, you need your passport for each, so they're done one after another." },
    { q: "What does 'ties to Pakistan' mean?", a: "Evidence you'll return: a job or business, property, family responsibilities, ongoing studies. The stronger these are, the easier the visa." },
  ],
  documents: [
    { q: "What is an FRC and when do I need it?", a: "A Family Registration Certificate from NADRA proves family relationships. It's needed when family members travel together or one sponsors another." },
    { q: "What photo size do visas need?", a: "It varies: Schengen 35×45 mm, US 51×51 mm, Japan 45×45 mm, China 33×48 mm. Use a recent photo on a white background, no glasses." },
    { q: "Do documents need to be in English?", a: "Yes, or with certified English translations — especially Nikah nama, FRC and property papers in Urdu." },
    { q: "Should I submit originals or copies?", a: "Most visa centres take copies and check originals at the counter. Passports are always original." },
    { q: "Can a fresh passport hurt my application?", a: "Not by itself — attach copies of visas and stamps from old passports to show your history." },
    { q: "Do I need my old passports?", a: "Yes, bring them. Previous visas and stamps are valuable evidence of compliant travel." },
  ],
  money: [
    { q: "How many months of bank statement do I need?", a: "Six months is standard for nearly every embassy, with a bank maintenance certificate dated close to submission." },
    { q: "What is a bank maintenance certificate?", a: "A letter from your bank confirming your account, its current balance and the average balance." },
    { q: "Why are sudden large deposits a problem?", a: "Officers worry the money is borrowed for the visa. Explain any large deposit with evidence such as a sale deed or salary arrears letter." },
    { q: "Does a joint account count?", a: "Yes, with both holders' consent. Attach a letter from the co-holder if they're not travelling." },
    { q: "Do tax returns help?", a: "Yes, especially for business owners and freelancers. FBR returns and active-taxpayer status show documented income." },
    { q: "Can a family member's account fund my trip?", a: "Yes, if the sponsor is close family — with their statement, sponsorship letter, CNIC and proof of relationship." },
  ],
  refusals: [
    { q: "Does a refusal stop me getting another visa?", a: "No, but you must declare it honestly. Hiding a refusal is far more damaging than the refusal itself." },
    { q: "Are visa fees refunded after a refusal?", a: "No. Official visa fees are non-refundable everywhere." },
    { q: "Can I appeal a visit-visa refusal?", a: "Visitor visas rarely carry appeal rights. A stronger fresh application is usually the realistic route." },
    { q: "Do countries share refusal information?", a: "Many do — Schengen states share a database, and the UK, US, Canada and Australia exchange data. Always answer refusal questions truthfully." },
    { q: "What is a 214(b) refusal?", a: "The US refusal for not showing strong enough ties to your home country. A new application needs a materially stronger profile." },
  ],
  family: [
    { q: "Can children travel with only one parent?", a: "Yes, with a consent letter signed by the other parent and a copy of their CNIC — airlines and embassies both check it." },
    { q: "Do infants need their own visa?", a: "Yes. Every traveller, including babies, needs their own passport and visa." },
    { q: "Can grandparents travel with grandchildren?", a: "Yes, with consent from both parents and their CNIC copies." },
    { q: "Should a newly married couple travel on the same file?", a: "Apply together and include the Nikah nama or NADRA marriage certificate, especially if passports show different family names." },
  ],
  business: [
    { q: "What is a business visa invitation letter?", a: "A letter on the host company's letterhead with its registration details, the purpose and dates of your visit and who pays." },
    { q: "Does a chamber of commerce letter help?", a: "Yes — it confirms your business is registered and active, and many embassies ask for it." },
    { q: "Can I attend a trade fair on a tourist visa?", a: "Use a business visa if the fair is the main purpose; it's more consistent and usually easier to approve." },
    { q: "Do I need company bank statements?", a: "Yes, for business visas: show the company's account alongside your personal one." },
  ],
  airport: [
    { q: "What does FIA immigration ask at the airport?", a: "Usually the purpose of travel, duration and return date. Keep your return ticket, hotel booking and visa printout handy." },
    { q: "How early should I reach the airport?", a: "Three hours before international departures — more around Eid and holidays." },
    { q: "Can I carry foreign currency in cash?", a: "Yes, within State Bank limits. Check the current limit before you travel." },
    { q: "What if I'm offloaded at the airport?", a: "Ask for the reason, keep your documents, and contact us — offloading is usually linked to missing or inconsistent documents." },
  ],
  agency: [
    { q: "Why use a visa consultant instead of applying myself?", a: "You can apply yourself for many visas. A good consultant saves time, prevents avoidable mistakes and builds a consistent file." },
    { q: "Can any consultant guarantee a visa?", a: "No. Only the embassy decides. Treat any 'guaranteed visa' promise as a warning sign." },
    { q: "How do I check if a travel agency is genuine?", a: "Check for a physical office, IATA accreditation for ticketing, written receipts, a clear refund policy and long-term reviews." },
    { q: "Do you keep my original documents?", a: "Only when they must be submitted to an embassy, and always with a signed receipt." },
    { q: "Is my information kept private?", a: "Yes. Documents are used only for your application and shared only with official channels." },
    { q: "Do you serve clients outside Islamabad?", a: "Yes. Most work happens on WhatsApp and email, and documents can be couriered." },
  ],
  travel: [
    { q: "Do I need a confirmed ticket for my visa?", a: "Usually not. A genuine, verifiable flight reservation is enough for most embassies, and they can check it." },
    { q: "Is travel insurance worth it?", a: "Yes. Schengen requires it, and medical costs abroad can be enormous everywhere." },
    { q: "Which Pakistani debit cards work abroad?", a: "Most work once you activate international usage in your banking app or by calling the bank." },
    { q: "Should I buy a local SIM or an eSIM?", a: "An eSIM bought before departure is usually cheapest and works on arrival — check your phone supports it." },
  ],
};

export function pickBank(topics: string[], max = 14, seed = ""): QA[] {
  const out: QA[] = [];
  const order = [...topics, ...Object.keys(FAQ_BANK).filter((t) => !topics.includes(t))];
  for (const t of order) for (const qa of rotate(FAQ_BANK[t] ?? [], seed + t)) if (out.length < max && !out.find((o) => o.q === qa.q)) out.push(qa);
  return out;
}

/** FAQs for hub pages: one entry per member country, using its own data. */
export function hubFaqs(members: Country[], extra: QA[] = []): QA[] {
  const per = members.slice(0, 24).map((c) => ({
    q: `Do Pakistanis need a visa for ${c.name}?`,
    a: `${c.route === "visafree" ? "No advance visa needed" : ROUTE_LABEL[c.route]} — official fee ${c.fee ? "about " + feeText(c.fee) : "free"}, processing ${c.processing}, stay ${c.stay.toLowerCase()}. ${c.tip.split(". ")[0]}. Full guide: /${pageSlug(c)}`,
  }));
  return [...per, ...extra].slice(0, 30);
}
