// Europe, UK and USA: verified data and the high-intent guides built on it.
// Sources:
//  - Schengen: European Commission (DG HOME) "Visa statistics for consulates", 2025 data, published 28 May 2026.
//    Applications lodged in Pakistan (all nationalities), short-stay (C) visas; refusal rate = refused / (issued + refused).
//  - UK: GOV.UK "Apply for a Standard Visitor visa", fees table, read 21 Dec 2026.
import type { Article } from "./pages";
import type { QA } from "./faqs";
import { COUNTRIES, Country, RATES } from "./countries";

export const SCHENGEN_SOURCE = "European Commission visa statistics for consulates in Pakistan, 2025 data (published May 2026)";
export const SCHENGEN_PK_TOTAL = { applications: 89270, refusal: 45.9 };

/** Short-stay visa refusal rate (%) and applications lodged in Pakistan, 2025. Only states with 200+ applications. */
export const SCHENGEN_PK_2025: Record<string, { refusal: number; applications: number }> = {
  germany: { refusal: 24.2, applications: 18792 },
  netherlands: { refusal: 53.4, applications: 13108 },
  spain: { refusal: 55.5, applications: 12296 },
  italy: { refusal: 39.2, applications: 10809 },
  france: { refusal: 37.2, applications: 9503 },
  denmark: { refusal: 78.7, applications: 5539 },
  belgium: { refusal: 57.4, applications: 4987 },
  switzerland: { refusal: 50.2, applications: 4682 },
  austria: { refusal: 73.3, applications: 2543 },
  portugal: { refusal: 48, applications: 2300 },
  hungary: { refusal: 67.2, applications: 1701 },
  romania: { refusal: 70.3, applications: 801 },
  poland: { refusal: 67.7, applications: 690 },
  greece: { refusal: 36, applications: 631 },
  "czech-republic": { refusal: 12.1, applications: 398 },
  bulgaria: { refusal: 46.8, applications: 393 },
};

export const UK_FEES: [string, number, string][] = [
  ["Standard Visitor visa", 135, "Up to 6 months"],
  ["Long-term visitor visa, 2 years", 506, "Up to 6 months per visit"],
  ["Long-term visitor visa, 5 years", 903, "Up to 6 months per visit"],
  ["Long-term visitor visa, 10 years", 1128, "Up to 6 months per visit"],
  ["Visitor visa for private medical treatment", 234, "Up to 11 months"],
];

const by = (s: string) => COUNTRIES.find((c) => c.slug === s) as Country;
const pkr = (n: number, cur: string) => `≈ PKR ${Math.round((n * RATES[cur]) / 100) * 100}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
const pct = (n: number) => `${n.toFixed(1).replace(/\.0$/, "")}%`;
const ranked = Object.entries(SCHENGEN_PK_2025).sort((a, b) => a[1].refusal - b[1].refusal);
const big = ranked.filter(([, v]) => v.applications >= 2000);
const schengenCountries = ranked.map(([s]) => by(s)).filter(Boolean);
const statFor = (s: string) => SCHENGEN_PK_2025[s];

/** Sentence used on each Schengen country page and in its "ratio" FAQ. */
export function schengenRatio(c: Country): string | null {
  const s = statFor(c.slug);
  if (!s) return null;
  const pos = ranked.findIndex(([k]) => k === c.slug) + 1;
  const cmp = s.refusal < SCHENGEN_PK_TOTAL.refusal ? "below" : "above";
  return `In 2025, ${s.applications.toLocaleString("en-US")} short-stay ${c.name} visa applications lodged in Pakistan were decided, and ${pct(s.refusal)} were refused, so roughly ${pct(100 - s.refusal)} were approved. The refusal rate is ${cmp} the all-Schengen average for Pakistan of ${pct(SCHENGEN_PK_TOTAL.refusal)} and ranks ${c.name} ${pos} of ${ranked.length} Schengen states by lowest refusal rate.`;
}

const art = (o: Omit<Article, "kind"> & { faqs: QA[] }): Article => ({ ...o, kind: "guide" });

export const EU_GUIDES: Article[] = [
  art({
    slug: "schengen-visa-success-rate-pakistan", eyebrow: "Data · Schengen",
    title: "Schengen Visa Success Rate from Pakistan by Country (2025 Data)",
    h1: "Schengen visa success rate from Pakistan, country by country",
    description: `Official 2025 EU data: ${pct(SCHENGEN_PK_TOTAL.refusal)} of Schengen visa applications in Pakistan were refused. See the approval and refusal rate for Germany, France, Italy, Spain and 12 more.`,
    lead: `${SCHENGEN_PK_TOTAL.applications.toLocaleString("en-US")} Schengen short-stay visa applications were decided in Pakistan in 2025, and ${pct(SCHENGEN_PK_TOTAL.refusal)} were refused, about three times the worldwide average.`,
    sections: [
      { h: "Refusal and approval rate by Schengen country (applications in Pakistan, 2025)", table: { head: ["Country", "Applications", "Refused", "Approved (approx.)"], rows: ranked.map(([s, v]) => [by(s).name, v.applications.toLocaleString("en-US"), pct(v.refusal), pct(100 - v.refusal)]) } },
      { h: "What these numbers mean for you", p: [
        `The figures are the European Commission's own consulate statistics. They count every short-stay application lodged in Pakistan (almost all by Pakistani citizens) and divide refusals by decisions taken.`,
        `Small samples move a lot from year to year: the Czech Republic's ${pct(statFor("czech-republic").refusal)} comes from only ${statFor("czech-republic").applications} applications. Among the busiest consulates (2,000+ applications), Germany had the lowest refusal rate at ${pct(statFor("germany").refusal)} and Denmark the highest at ${pct(statFor("denmark").refusal)}.`,
      ] },
      { h: "Why Pakistani applications are refused so often", list: ["Funds that appear suddenly before applying, or a balance that does not match the declared salary", "No proof of a job, business or property that makes a return believable", "Hotel and flight bookings that were cancelled after the visa appointment", "Applying to an 'easy' embassy when most of the trip is in another country", "Purpose of travel not explained: no cover letter, vague itinerary"] },
      { h: "How to raise your own chances", steps: [
        { t: "Apply to the right country", d: "The country where you spend the most nights (or enter first, if equal) must issue the visa. Choosing another embassy is itself a refusal reason." },
        { t: "Show a stable bank history", d: "Six months of statements with salary or business income flowing in, not one large deposit." },
        { t: "Prove you will come back", d: "Employer leave letter or NOC, business registration, property papers, family in Pakistan." },
        { t: "Build travel history first", d: "Trips to Malaysia, Turkey, the UAE or Azerbaijan, returned on time, make a first Schengen file stronger." },
      ] },
    ],
    faqs: [
      { q: "Which Schengen country has the highest approval rate for Pakistanis?", a: `Among consulates with at least 2,000 applications, Germany: it approved about ${pct(100 - statFor("germany").refusal)} of ${statFor("germany").applications.toLocaleString("en-US")} decisions in 2025. The Czech Republic's rate was higher but from only ${statFor("czech-republic").applications} applications.` },
      { q: "What is the Schengen visa ratio from Pakistan in 2026?", a: `The latest official figures (2025) show ${pct(SCHENGEN_PK_TOTAL.refusal)} refused and about ${pct(100 - SCHENGEN_PK_TOTAL.refusal)} approved across all Schengen states. 2026 figures will be published by the European Commission in mid-2027.` },
      { q: "Which Schengen country refuses the most Pakistani applications?", a: `Denmark refused ${pct(statFor("denmark").refusal)} of ${statFor("denmark").applications.toLocaleString("en-US")} applications in 2025, followed by Austria (${pct(statFor("austria").refusal)}) and Romania (${pct(statFor("romania").refusal)}).` },
      { q: "Do agents with a '95% ratio' have better odds?", a: "No consultant can change an embassy's decision. A high claimed ratio usually means they turn away weak files or count only approvals. Ask how they calculate it." },
    ],
    countries: schengenCountries,
    related: ["schengen-visa-from-pakistan", "easiest-schengen-visa-for-pakistani", "schengen-visa-bank-balance-pakistan"],
  }),

  art({
    slug: "easiest-schengen-visa-for-pakistani", eyebrow: "Guide · Schengen",
    title: "Easiest Schengen Visa for Pakistanis in 2026 (Real EU Data)",
    h1: "Which is the easiest Schengen visa for Pakistanis?",
    description: `Easiest Schengen country for Pakistani applicants in 2026, ranked on official EU refusal rates: Germany, Greece, France and Italy, plus the main-destination rule you cannot ignore.`,
    lead: "On the official numbers, Germany is the most accessible large Schengen consulate for Pakistanis. But you can only apply where your trip mainly takes place, so 'easiest' depends on your itinerary.",
    sections: [
      { h: "Lowest refusal rates among the busiest consulates in Pakistan (2025)", table: { head: ["Rank", "Country", "Refused", "Applications"], rows: big.map(([s, v], i) => [String(i + 1), by(s).name, pct(v.refusal), v.applications.toLocaleString("en-US")]) } },
      { h: "The rule that decides which embassy you use", p: ["Under the Schengen Visa Code you apply to the country of your main destination: the one where you spend the most nights. If nights are equal, apply to the country you enter first. An itinerary built around an 'easy' country that you do not really plan to visit is a common reason for refusal and can be checked against your entry stamps later."] },
      { h: "Which country to choose by trip type", list: [
        "Germany: city breaks, trade fairs and family visits; the lowest refusal rate among large consulates",
        "France and Italy: classic first trips to Paris, Rome or Milan; refusal rates below the Pakistan average",
        "Greece: island holidays; a lower refusal rate than average, from a small number of applications",
        "Spain and the Netherlands: refusal rates above 50% in 2025, so prepare an especially strong file",
      ] },
      { h: "What makes any Schengen file 'easy'", list: ["Six months of steady bank statements", "A job or business you clearly return to", "Earlier visas from the UK, US, Turkey, Malaysia or the Gulf, used and returned on time", "A simple, believable itinerary with refundable bookings"] },
    ],
    faqs: [
      { q: "Is Germany really the easiest Schengen visa for Pakistanis?", a: `By the 2025 numbers, yes among large consulates: ${pct(statFor("germany").refusal)} refused versus the Pakistan average of ${pct(SCHENGEN_PK_TOTAL.refusal)}. It still needs a complete, honest file.` },
      { q: "Can I get a visa from an easier country and travel to another?", a: "Only if the easier country genuinely is your main destination. Otherwise the visa can be refused, or you can be questioned at the border." },
      { q: "Which Schengen country is easiest for a first-time traveller?", a: "There is no special route for first-timers. Build some travel history with eVisa countries first, then apply where your trip mainly is." },
    ],
    countries: big.map(([s]) => by(s)),
    related: ["schengen-visa-success-rate-pakistan", "schengen-visa-from-pakistan", "schengen-90-180-rule-explained"],
  }),

  art({
    slug: "schengen-visa-bank-balance-pakistan", eyebrow: "Guide · Schengen",
    title: "Schengen Visa Bank Balance Required from Pakistan (2026)",
    h1: "How much bank balance do you need for a Schengen visa from Pakistan?",
    description: "Recommended bank balance for a Schengen visa from Pakistan by country, how embassies read your 6-month statement, sponsors and the deposits that cause refusals.",
    lead: "Embassies don't ask for one fixed amount. They check that your normal balance and income comfortably cover the trip, and that the money has a history.",
    sections: [
      { h: "Suggested closing balance by country (one adult)", table: { head: ["Country", "Suggested balance", "Official fee"], rows: schengenCountries.map((c) => [c.name, c.funds, c.fee ? `${c.fee.cur} ${c.fee.amount}` : "Free"]) } },
      { h: "How visa officers read your statement", list: ["Six months of history, stamped or verifiable from the bank", "Salary or business income arriving regularly", "Spending that matches your stated lifestyle", "No large cash deposit in the weeks before applying, or a clear paper trail for it", "Balance that covers flights, hotels and daily costs with room to spare"] },
      { h: "If a family member is paying", steps: [
        { t: "Sponsor letter", d: "Who pays, the relationship and the trip dates." },
        { t: "Sponsor's documents", d: "Six-month statement, income proof and CNIC copy." },
        { t: "Proof of relationship", d: "Family registration certificate (FRC) from NADRA." },
      ] },
    ],
    faqs: [
      { q: "Is 10 lakh enough for a Schengen visa from Pakistan?", a: "For one adult on a 1–2 week trip it is usually comfortable, provided the money has a six-month history and matches your income. The pattern matters more than the figure." },
      { q: "Can I show my father's or spouse's bank statement?", a: "Yes, with a sponsor letter, the sponsor's income proof and an FRC showing the relationship. Add your own statement too if you have one." },
      { q: "Will a sudden deposit get my visa refused?", a: "Unexplained large deposits are one of the most common refusal reasons. If money arrived recently, attach the sale deed, gift deed or other source document." },
    ],
    countries: schengenCountries,
    related: ["bank-statement-for-visa-pakistan", "schengen-visa-success-rate-pakistan", "sponsorship-letter-for-visa"],
  }),

  art({
    slug: "schengen-visa-appointment-pakistan", eyebrow: "Guide · Schengen",
    title: "Schengen Visa Appointment in Pakistan: How to Book (2026)",
    h1: "How to book a Schengen visa appointment in Pakistan",
    description: "Where each Schengen country takes visa applications in Pakistan, when to book (up to 6 months ahead), biometrics, processing time and tips to get a slot.",
    lead: "Every Schengen country uses its own embassy or appointed visa centre in Pakistan. Slots for summer travel go fast, so book as early as the rules allow.",
    sections: [
      { h: "Where to apply, by country", table: { head: ["Country", "Where you apply", "Processing"], rows: schengenCountries.map((c) => [c.name, c.applyAt, c.processing]) } },
      { h: "Timing rules", list: ["Apply no earlier than 6 months and no later than 15 days before travel", "Decisions usually take 15 calendar days, and can be extended to 45 in individual cases", "Fingerprints are taken at your first application and reused for 59 months", "Book early for June–August and December travel"] },
      { h: "Getting a slot", steps: [
        { t: "Check the main destination", d: "Book with the country where you'll spend most nights." },
        { t: "Prepare documents first", d: "Slots are wasted if the file isn't ready on the day." },
        { t: "Check daily at release times", d: "New slots often appear early in the morning; never pay anyone who claims to sell guaranteed slots." },
        { t: "Bring originals and copies", d: "Passport, old passports, bank statement, bookings, insurance and photos." },
      ] },
    ],
    faqs: [
      { q: "How early can I book a Schengen visa appointment from Pakistan?", a: "You can apply up to 6 months before your trip. Booking 2–3 months ahead is sensible for summer." },
      { q: "Is buying an appointment slot from an agent legal?", a: "Selling appointment slots breaks the visa centres' rules, and slots booked under someone else's details can be cancelled. Use the official booking system." },
      { q: "Do I need biometrics for every Schengen application?", a: "No. Fingerprints are stored for 59 months, so repeat applicants within that window usually skip them." },
    ],
    countries: schengenCountries,
    related: ["vfs-global-pakistan-guide", "schengen-visa-from-pakistan", "embassy-appointment-booking"],
  }),

  art({
    slug: "uk-visa-fee-in-pakistan", eyebrow: "Guide · UK",
    title: "UK Visa Fee in Pakistan 2026: £135 Visit Visa in PKR",
    h1: "UK visit visa fee in Pakistan (2026), in pounds and rupees",
    description: "UK Standard Visitor visa fee for Pakistanis: £135 for 6 months, £506 for 2 years, £903 for 5 years and £1,128 for 10 years, with PKR amounts and extra VFS costs.",
    lead: "The UK Standard Visitor visa costs £135 for a stay of up to 6 months. Long-term visit visas cost more but let you return for 2, 5 or 10 years.",
    sections: [
      { h: "UK visitor visa fees from Pakistan", table: { head: ["Visa", "Fee (GBP)", "Approx. PKR", "Stay"], rows: UK_FEES.map(([v, f, s]) => [v, `£${f.toLocaleString("en-US")}`, pkr(f, "GBP"), s]) } },
      { h: "Costs on top of the visa fee", list: ["Optional priority or super-priority decision services, priced at booking", "Optional VFS Global extras such as courier, SMS updates or a premium lounge", "Translation of any document not in English", "Travel insurance (not compulsory for the UK, but recommended)"] },
      { h: "How you pay", p: ["The visa fee is paid online in pounds on GOV.UK when you submit the form, by debit or credit card. Your bank converts it to rupees at its own rate, so the PKR amount on your statement may differ slightly from the estimate above."] },
    ],
    faqs: [
      { q: "What is the UK visit visa fee for Pakistanis in 2026?", a: `£135 for a Standard Visitor visa of up to 6 months, about ${pkr(135, "GBP").replace("≈ ", "")}.` },
      { q: "Is the UK visa fee refundable if I'm refused?", a: "No. The fee pays for the decision, so it is not refunded after a refusal." },
      { q: "Is a 2-year UK visa worth it?", a: "If you will visit at least twice in two years and already have UK or other strong travel history, the £506 long-term visa can save repeat applications. First-time applicants are usually better with the 6-month visa." },
    ],
    countries: [by("united-kingdom")],
    related: ["united-kingdom-visit-visa-from-pakistan", "uk-visa-processing-time-pakistan", "uk-visit-visa-checklist-pakistan"],
  }),

  art({
    slug: "uk-visa-processing-time-pakistan", eyebrow: "Guide · UK",
    title: "UK Visa Processing Time from Pakistan (2026)",
    h1: "How long does a UK visit visa take from Pakistan?",
    description: "UK visit visa processing time from Pakistan: usually 3 weeks after biometrics, apply up to 3 months ahead, priority options, and what causes delays.",
    lead: "Most UK visit visa decisions arrive within 3 weeks of your biometrics appointment. You can apply up to 3 months before you travel.",
    sections: [
      { h: "UK visa timeline from Pakistan", steps: [
        { t: "Online form on GOV.UK", d: "Fill the visitor form and pay the £135 fee." },
        { t: "Biometrics at VFS Global", d: "Islamabad, Lahore, Karachi or Mirpur; bring your passport and documents." },
        { t: "Decision", d: "Usually within 3 weeks; faster with a paid priority service where offered." },
        { t: "Passport return", d: "Collect from VFS or by courier, then check the vignette dates and name." },
      ] },
      { h: "What slows a UK decision down", list: ["Additional checks on documents or sponsor", "Applications during the summer peak (May–August)", "Missing translations or unclear bank statements", "Previous refusals or immigration history not declared"] },
      { h: "When to apply", p: ["Apply 8–12 weeks before travel. The earliest is 3 months before your trip, and applying earlier than that is not possible. For weddings or exams, allow extra time and book refundable flights."] },
    ],
    faqs: [
      { q: "How long does a UK visit visa take from Pakistan in 2026?", a: "Usually up to 3 weeks after biometrics. Priority services can shorten this when available." },
      { q: "How early can I apply for a UK visit visa?", a: "Up to 3 months before your travel date." },
      { q: "Can I track my UK visa application?", a: "VFS sends status updates when the passport is ready. The decision itself is not shown online before the passport is returned." },
    ],
    countries: [by("united-kingdom")],
    related: ["united-kingdom-visit-visa-from-pakistan", "uk-visa-fee-in-pakistan", "vfs-global-pakistan-guide"],
  }),

  art({
    slug: "us-visa-interview-questions-pakistan", eyebrow: "Guide · USA",
    title: "US Visa Interview Questions for Pakistanis (B1/B2, 2026)",
    h1: "US visit visa interview questions for Pakistanis, and how to answer",
    description: "The US B1/B2 interview questions Pakistanis are asked in Islamabad and Karachi: purpose, job, funds, family and travel history, with answer tips and 214(b) explained.",
    lead: "A US visit visa interview usually lasts two to three minutes. The officer decides whether you are a genuine visitor who will return, mostly from your answers and your DS-160.",
    sections: [
      { h: "Questions about your trip", list: ["Why are you going to the United States?", "Where will you stay, and for how long?", "Who are you visiting, and what do they do?", "Have you booked tickets or hotels?"] },
      { h: "Questions about your life in Pakistan", list: ["What do you do, and how long have you worked there?", "How much do you earn?", "Are you married? Do you have children?", "Who is paying for the trip?"] },
      { h: "Questions about your history", list: ["Which countries have you visited?", "Have you ever been refused a visa?", "Do you have relatives in the US, and what is their status?"] },
      { h: "How to answer", list: ["Answer only what is asked, in one or two sentences", "Make every answer match your DS-160 exactly", "Speak for yourself; don't let a family member answer", "Carry documents but show them only if asked", "Never read a memorised script"] },
      { h: "What a 214(b) refusal means", p: ["Most US visit visa refusals in Pakistan are under section 214(b): the officer was not convinced you will return. It is not a ban. Reapply only when something real has changed, such as a new job, more travel history or a clearer purpose."] },
    ],
    faqs: [
      { q: "What is the most common US visa interview question for Pakistanis?", a: "'What is the purpose of your trip?' Answer in one clear sentence, then wait for the next question." },
      { q: "Can I take documents to the US visa interview?", a: "Yes, take your DS-160 confirmation, appointment letter, passport, and proof of job and funds, but officers often don't ask for them." },
      { q: "Can I reapply after a 214(b) refusal?", a: "Yes, there is no waiting period, but reapplying with the same circumstances usually gets the same result." },
    ],
    countries: [by("united-states")],
    related: ["united-states-visit-visa-from-pakistan", "us-visa-ds-160-guide-pakistan", "us-visa-appointment-pakistan"],
  }),

  art({
    slug: "us-visa-appointment-pakistan", eyebrow: "Guide · USA",
    title: "US Visa Appointment in Pakistan: Fee & Wait Times (2026)",
    h1: "How to book a US visa appointment in Pakistan",
    description: "Book a US B1/B2 visa interview in Islamabad or Karachi: DS-160, the USD 185 fee, scheduling, how to check official wait times and how to prepare.",
    lead: "US visit visa interviews for Pakistanis take place at the US Embassy in Islamabad and the Consulate General in Karachi. Waiting times are long, so start well before you plan to travel.",
    sections: [
      { h: "Booking step by step", steps: [
        { t: "Fill the DS-160", d: "Online at the official Consular Electronic Application Center; save the confirmation page." },
        { t: "Pay the USD 185 fee", d: "Through the official US visa appointment system for Pakistan, linked from pk.usembassy.gov." },
        { t: "Choose Islamabad or Karachi", d: "Schedule the interview date; the fee receipt stays valid for a year." },
        { t: "Attend the interview", d: "Bring the passport, DS-160 page and appointment letter. Most decisions are given at the window." },
      ] },
      { h: "Wait times", p: ["The US State Department publishes estimated interview wait times for each post on travel.state.gov (Global Visa Wait Times). In 2026, trackers reported B1/B2 waits for Pakistan running from several months to more than a year, so check the official figure before planning a trip."] },
      { h: "Mistakes that waste an appointment", list: ["DS-160 details that don't match your passport", "A photo that doesn't meet the 600×600 px, white background rule", "Booking with an agent's email or phone, so you miss updates", "Paying unofficial 'slot sellers'"] },
    ],
    faqs: [
      { q: "What is the US visa fee in Pakistan?", a: "USD 185 for a B1/B2 visit visa, paid before you can book an interview." },
      { q: "Where are US visa interviews held in Pakistan?", a: "At the US Embassy in Islamabad and the US Consulate General in Karachi." },
      { q: "Can I get an earlier US visa appointment?", a: "Expedited appointments exist only for genuine emergencies such as medical treatment or a funeral, requested through the official system with proof." },
    ],
    countries: [by("united-states")],
    related: ["united-states-visit-visa-from-pakistan", "us-visa-ds-160-guide-pakistan", "us-visa-interview-questions-pakistan"],
  }),
];

