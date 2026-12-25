import { COUNTRIES, Country, feeText } from "./countries";
import { DROPBOX, dropboxList, fmtPKR } from "./site";
import { priceFor, priceText, includesOfficial } from "./prices";
import { EU_GUIDES, SCHENGEN_PK_TOTAL } from "./europe";
import { QA, hubFaqs, pickBank, FAQ_BANK } from "./faqs";
import { GROUNDS, STRICT_REASONS, ASIAN_REASONS } from "./refusals";

export type Section = {
  h: string;
  /** Optional anchor id, so other pages can link straight to this section. */
  id?: string;
  p?: string[];
  list?: string[];
  steps?: { t: string; d: string }[];
  table?: { head: string[]; rows: string[][] };
};

/** 35–65 word direct answer for an article (featured snippets / voice): the lead, completed with the first concrete section. */
export function articleAnswer(a: { lead: string; sections: Section[] }): string {
  const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
  let out = a.lead.trim();
  const end = (s: string) => (/[.!?]$/.test(s) ? s : s + ".");
  for (const s of a.sections) {
    if (words(out) >= 35) break;
    const parts: string[] = s.p ? s.p.join(" ").split(/(?<=[.!?])\s+/)
      : s.list ? s.list : s.steps ? s.steps.map((x) => x.t) : s.table ? s.table.rows.map((r) => r.slice(0, 2).join(" ")) : [];
    if (!parts.length) continue;
    const lead = s.p ? "" : `${s.h}: `;
    let add = "";
    for (const part of parts) {
      const next = add ? `${add}${s.p ? " " : "; "}${part.replace(/\.$/, "")}` : part.replace(/\.$/, "");
      if (words(out) + words(lead + next) > 65) break;
      add = next;
    }
    if (add) out = `${end(out)} ${lead}${end(add)}`;
  }
  return end(out);
}

export type Kind = "hub" | "service" | "guide" | "city";

export interface Article {
  slug: string;
  kind: Kind;
  title: string; // <title>
  h1: string;
  description: string;
  eyebrow: string;
  lead: string;
  sections: Section[];
  faqs: QA[];
  countries?: Country[];
  related?: string[]; // slugs of other articles or country pages
}

const by = (f: (c: Country) => boolean) => COUNTRIES.filter(f);
const names = (cs: Country[]) => cs.map((c) => c.name);

// ═════════════════════════════ HUBS ═════════════════════════════
const HUBS: Article[] = [
  {
    slug: "schengen-visa-from-pakistan", kind: "hub", eyebrow: "Europe · 29 countries",
    title: "Schengen Visa from Pakistan 2026 — Fee €90, Documents & Country Guides",
    h1: "Schengen visa from Pakistan: all 29 countries, one guide",
    description: "Schengen visit visa for Pakistanis: €90 fee, documents, bank balance, insurance and which embassy to apply to. Country-by-country guides and fixed, published prices.",
    lead: "One Schengen visa opens 29 European countries for up to 90 days. The trick is applying to the right country, with a file that tells one consistent story.",
    countries: by((c) => c.region === "schengen"),
    sections: [
      { h: "Which country should I apply to?", p: ["Apply to the country where you will spend the most nights. If nights are equal, apply to the country you'll enter first. Applying to an 'easier' country you barely visit is a well-known refusal reason, and can cause problems at the border.", "Our easiest Schengen visa and success-rate guides, linked at the end of this page, compare the countries with real EU figures."] },
      { h: "What the Schengen file looks like", list: ["Passport (6 months validity, issued within 10 years) and old passports", "Application form and 35×45 mm photos", "Travel medical insurance — minimum €30,000 cover", "6-month bank statement + maintenance certificate", "Employment letter, leave approval / business documents", "Flight reservation and hotel bookings for every night", "Cover letter and day-by-day itinerary"] },
      { h: "Fees at a glance", table: { head: ["Applicant", "Embassy fee", "Notes"], rows: [["Adult", "€90", "Paid in PKR at the mission's rate"], ["Child 6–11", "€45", "Own application needed"], ["Child under 6", "Free", "Own application needed"], ["Visa-centre fee", "≈ €20–40", "Charged by VFS / TLS / BLS"]] } },
    ],
    faqs: [],
    related: ["easiest-schengen-visa-for-pakistani", "schengen-visa-success-rate-pakistan", "schengen-visa-bank-balance-pakistan", "schengen-visa-appointment-pakistan"],
  },
  {
    slug: "gulf-visit-visa-from-pakistan", kind: "hub", eyebrow: "UAE · Saudi · Qatar · Oman · Bahrain · Kuwait",
    title: "Gulf Visit Visa from Pakistan 2026 — Dubai, Saudi, Qatar, Oman Fees",
    h1: "Gulf visit visas for Pakistanis — compared side by side",
    description: "Compare UAE, Saudi Arabia, Qatar, Oman, Bahrain and Kuwait visit visas for Pakistanis: route, fee, processing time and what immigration checks.",
    lead: "The Gulf is the most-visited region from Pakistan — but every country has a different route: sponsored e-visas, arrival visas, and online eVisas.",
    countries: by((c) => c.region === "gulf"),
    sections: [
      { h: "Quick comparison", table: { head: ["Country", "Route", "Typical stay"], rows: by((c) => c.region === "gulf").map((c) => [c.name, c.route === "voa" ? "On arrival" : c.route === "sponsor" ? "Sponsored" : c.route === "conditional" ? "eVisa / embassy" : "eVisa", c.stay]) } },
      { h: "What Gulf immigration checks now", list: ["Return ticket that matches your visa dates", "Hotel booking or host's address and ID", "Cash or card funds for your stay", "Polio vaccination certificate from NIMS", "A clean record — previous overstays are flagged across GCC systems"] },
      { h: "Umrah and Saudi tourist visas", p: ["Umrah is arranged through licensed operators as a package. If you hold a valid US, UK or Schengen visa, Saudi Arabia's tourist eVisa also lets you perform Umrah outside Hajj season — see our Saudi Arabia guide."] },
    ],
    faqs: [],
  },
  {
    slug: "middle-east-visa-from-pakistan", kind: "hub", eyebrow: "Türkiye · Egypt · Jordan · Iran · Iraq",
    title: "Middle East Visa from Pakistan — Turkey, Egypt, Jordan, Iran, Iraq",
    h1: "Middle East visas for Pakistani travellers",
    description: "Turkey, Egypt, Jordan, Iran and Iraq visas for Pakistanis — tourism and Ziyarat routes, fees, documents and processing times.",
    lead: "From Istanbul's mosques to Ziyarat in Karbala and Mashhad, the wider Middle East is rich in history for Pakistani travellers — with very different visa routes.",
    countries: by((c) => c.region === "middle-east"),
    sections: [
      { h: "Ziyarat travel", p: ["Iran and Iraq are the main Ziyarat destinations. Iraqi visas around Arbaeen are usually processed for registered group organisers; Iranian visas start online and are collected at the embassy or a consulate (Karachi, Peshawar, Quetta, Lahore)."] },
      { h: "Türkiye: the e-Visa shortcut", p: ["Most Pakistanis need a sticker visa for Türkiye. But if you hold a valid US, UK, Schengen or Irish visa, the conditional e-Visa can be issued online in minutes."] },
    ],
    faqs: [],
  },
  {
    slug: "uk-and-non-schengen-europe-visa", kind: "hub", eyebrow: "UK · Ireland · Balkans · Caucasus",
    title: "UK, Ireland & Non-Schengen Europe Visas for Pakistanis 2026",
    h1: "UK, Ireland and the rest of Europe",
    description: "UK visitor visa (£135), Ireland, Cyprus, Georgia, Serbia and the Balkans for Pakistani passport holders. Which need a visa, which accept your existing one.",
    lead: "Not all of Europe is Schengen. The UK, Ireland and Cyprus issue their own visas, and much of the Balkans lets you in on a visa you already have.",
    countries: by((c) => c.region === "europe"),
    sections: [
      { h: "Your existing visa may already be enough", p: ["Serbia, Albania, Montenegro, Bosnia, North Macedonia and Georgia generally admit Pakistani travellers who hold a valid US, UK or Schengen visa. That turns a Schengen trip into a Balkans road trip at no extra visa cost."] },
      { h: "UK visitor visa in one paragraph", p: ["Apply online at GOV.UK (£135 for 6 months), give biometrics at VFS Global in Islamabad, Lahore, Karachi or Mirpur, and wait about three weeks. Decisions are about credibility — natural finances and real ties to Pakistan."] },
    ],
    faqs: [],
  },
  {
    slug: "e-visa-countries-for-pakistani", kind: "hub", eyebrow: "Apply online · no passport submission",
    title: "E-Visa Countries for Pakistani Passport 2026 — Full List with Fees",
    h1: "Every country that gives Pakistanis an eVisa or ETA",
    description: "Full list of eVisa and ETA countries for Pakistani passport holders in 2026, with official fee, processing time and the official portal for each.",
    lead: "No embassy queues, no posting passports: these countries let Pakistanis apply online. Always use the official portal — we link each one.",
    countries: by((c) => c.route === "evisa" || c.route === "eta"),
    sections: [
      { h: "How eVisas work", steps: [{ t: "Apply online", d: "On the government portal — never a look-alike site." }, { t: "Upload documents", d: "Passport scan, photo, and usually hotel and ticket." }, { t: "Pay by card", d: "Activate international payments on your debit card first." }, { t: "Print the PDF", d: "Carry it with your passport; airlines check it at check-in." }] },
      { h: "Watch out for copycat sites", p: ["Search results are full of unofficial 'eVisa' sites charging 3–5 times the real fee. Every country page on this site links the official government portal."] },
    ],
    faqs: [],
  },
  {
    slug: "visa-on-arrival-countries-for-pakistani", kind: "hub", eyebrow: "Arrive & get stamped",
    title: "Visa on Arrival Countries for Pakistani Passport 2026",
    h1: "Visa on arrival for Pakistani passport holders",
    description: "Countries that give Pakistanis a visa on arrival in 2026 — Maldives, Nepal, Qatar, Rwanda and more — with conditions, fees and what to carry.",
    lead: "Visa on arrival doesn't mean 'no rules'. Officers still check bookings, funds and return tickets — and airlines check them before you board.",
    countries: by((c) => c.route === "voa"),
    sections: [
      { h: "Carry this every time", list: ["Passport valid 6+ months", "Confirmed return ticket", "Hotel booking for every night", "Cash or card for your stay", "Polio certificate (for leaving Pakistan)"] },
    ],
    faqs: [],
  },
  {
    slug: "visa-free-countries-for-pakistani-passport", kind: "hub", eyebrow: "No visa in advance",
    title: "Visa-Free Countries for Pakistani Passport 2026 — Updated List",
    h1: "Visa-free and arrival-visa countries for Pakistanis",
    description: "Where can Pakistani passport holders travel without a visa in 2026? Visa-free and visa-on-arrival destinations, with the catch for each one.",
    lead: "Pakistan's passport has a short visa-free list — but it includes some beautiful places. The catch is usually the route there, not the entry itself.",
    countries: by((c) => c.route === "visafree"),
    sections: [
      { h: "The transit trap", p: ["Many Caribbean and Pacific visa-free countries are reached through the US, UK, Australia or New Zealand — and those countries may require a transit visa. Plan the route before you book."] },
    ],
    faqs: [],
  },
  {
    slug: "easiest-visa-countries-for-pakistani", kind: "hub", eyebrow: "Quick approvals",
    title: "Easiest Visa Countries for Pakistanis in 2026 (Honest List)",
    h1: "The easiest visas for Pakistani passport holders",
    description: "The easiest countries for Pakistanis to get a visa in 2026 — online visas with short processing and simple documents. Fees, stay and what to watch for.",
    lead: "'Easy' means online, inexpensive and predictable — not guaranteed. These destinations have the simplest files for Pakistani travellers.",
    countries: ["azerbaijan", "malaysia", "uzbekistan", "sri-lanka", "maldives", "vietnam", "nepal", "qatar", "georgia", "kenya", "oman", "cambodia"].map((s) => COUNTRIES.find((c) => c.slug === s)!).filter(Boolean),
    sections: [
      { h: "Our honest top picks", list: ["Azerbaijan — online visa, 3-hour direct flight", "Malaysia — eVisa, halal-friendly, English spoken", "Uzbekistan — eVisa and Silk Road history, 2 hours away", "Sri Lanka — ETA at the SAARC rate, short flight", "Maldives — free arrival visa with a confirmed booking", "Vietnam — eVisa open to all nationalities"] },
    ],
    faqs: [],
  },
  {
    slug: "cheapest-countries-to-visit-from-pakistan", kind: "hub", eyebrow: "Budget travel",
    title: "Cheapest Countries to Visit from Pakistan in 2026 — Visa + Flight",
    h1: "The cheapest countries to visit from Pakistan",
    description: "Budget destinations from Pakistan with low visa fees, short flights and affordable daily costs: Azerbaijan, Uzbekistan, Sri Lanka, Nepal, Vietnam and more.",
    lead: "Total trip cost = visa + flights + daily spending. These destinations score low on all three.",
    countries: ["azerbaijan", "uzbekistan", "sri-lanka", "nepal", "vietnam", "kyrgyzstan", "georgia", "cambodia", "malaysia", "maldives"].map((s) => COUNTRIES.find((c) => c.slug === s)!).filter(Boolean),
    sections: [
      { h: "How we ranked them", p: ["We combined the official visa fee, a typical return flight from Lahore or Islamabad, and a realistic mid-range daily budget. Prices change, so we quote you live fares before you book."] },
    ],
    faqs: [],
  },
  {
    slug: "asia-visa-from-pakistan", kind: "hub", eyebrow: "East, Southeast & South Asia",
    title: "Asia Visit Visa from Pakistan — Thailand, Malaysia, China, Japan & More",
    h1: "Asia visas for Pakistani travellers",
    description: "Visit visas for Thailand, Malaysia, Singapore, Indonesia, Vietnam, China, Japan, Korea, Sri Lanka, Maldives and Nepal — fees, routes and processing for Pakistanis.",
    lead: "Asia offers Pakistani travellers the widest choice: online visas for Southeast Asia, business visas for China and carefully prepared files for Japan and Korea.",
    countries: by((c) => ["east-asia", "southeast-asia", "south-asia"].includes(c.region)),
    sections: [
      { h: "Combine countries to save", list: ["Malaysia + Singapore — 1-hour flight or bus", "Thailand + Cambodia — Bangkok to Siem Reap in an hour", "Sri Lanka + Maldives — 1-hour hop from Colombo", "Vietnam + Cambodia — overland via Ho Chi Minh City"] },
    ],
    faqs: [],
  },
  {
    slug: "central-asia-visa-from-pakistan", kind: "hub", eyebrow: "Silk Road & Caucasus",
    title: "Central Asia Visa from Pakistan — Azerbaijan, Uzbekistan, Kazakhstan",
    h1: "Central Asia and the Caucasus from Pakistan",
    description: "Azerbaijan, Uzbekistan, Kazakhstan, Kyrgyzstan, Tajikistan and Turkmenistan visas for Pakistanis — mostly online, with short flights.",
    lead: "Central Asia is close, affordable and mostly online-visa territory — and deeply tied to Islamic history.",
    countries: by((c) => c.region === "central-asia"),
    sections: [
      { h: "Why it's booming", p: ["Direct flights from Lahore, Islamabad and Karachi to Baku and Tashkent take 2–4 hours. eVisas cost USD 20–50. For many Pakistani families it's the new Dubai."] },
    ],
    faqs: [],
  },
  {
    slug: "africa-visa-from-pakistan", kind: "hub", eyebrow: "Safari, beaches & heritage",
    title: "Africa Visa from Pakistan — Kenya, Tanzania, Egypt, Morocco & More",
    h1: "African visas for Pakistani passport holders",
    description: "Kenya eTA, Tanzania, Rwanda, Uganda, Ethiopia eVisas, Morocco, Tunisia and South Africa — routes, fees and safari seasons for Pakistanis.",
    lead: "Much of Africa is now online-visa territory for Pakistanis — safari, Zanzibar beaches and historic Muslim cities like Harar, Fes and Kairouan.",
    countries: by((c) => c.region === "africa"),
    sections: [
      { h: "Health requirements", p: ["Yellow fever vaccination is recommended for East Africa and required for some onward travel. Carry the certificate with your passport."] },
    ],
    faqs: [],
  },
  {
    slug: "americas-visa-from-pakistan", kind: "hub", eyebrow: "USA · Canada · Latin America · Caribbean",
    title: "USA, Canada & Latin America Visa from Pakistan 2026",
    h1: "Visas to the Americas for Pakistanis",
    description: "US B1/B2, Canada visitor visa, Mexico, Brazil, Argentina and visa-free Caribbean islands for Pakistani passport holders.",
    lead: "The US and Canada are the hardest common visas for Pakistanis — and a valid US visa unlocks much of Latin America.",
    countries: by((c) => c.region === "americas"),
    sections: [
      { h: "One visa, many doors", p: ["A valid US visa can let Pakistani travellers enter Mexico and may simplify Argentina, Colombia and Peru. Plan these trips around the US visa you already hold."] },
    ],
    faqs: [],
  },
  {
    slug: "countries-visa-free-with-us-uk-schengen-visa", kind: "hub", eyebrow: "Make your visa work harder",
    title: "Visa-Free Countries with a US, UK or Schengen Visa (2026)",
    h1: "Already have a US, UK or Schengen visa? Go further.",
    description: "Countries that let Pakistani passport holders enter visa-free or with a quick eVisa if they hold a valid US, UK or Schengen visa.",
    lead: "A strong visa in your passport is a key to more doors than you think. These countries reward it with visa-free entry or a fast online visa.",
    countries: by((c) => !!c.shortcut),
    sections: [
      { h: "Rules to remember", list: ["The visa usually must be valid for your entire stay", "Some countries require it to be multiple-entry or already used once", "Residence permits often count too", "Rules change — confirm on the official portal before you fly"] },
    ],
    faqs: [],
  },
  {
    slug: "honeymoon-destinations-from-pakistan", kind: "hub", eyebrow: "For couples",
    title: "Best Honeymoon Destinations from Pakistan 2026 — Visa & Budget",
    h1: "Honeymoon destinations from Pakistan, with the visa sorted",
    description: "Bali, Maldives, Turkey, Malaysia, Thailand, Switzerland, Azerbaijan and Greece — honeymoon visas for Pakistani couples, fees and best seasons.",
    lead: "The best honeymoon is the one where the visa isn't a worry. Here's how each favourite works for a newly married Pakistani couple.",
    countries: ["indonesia", "maldives", "turkey", "malaysia", "thailand", "switzerland", "azerbaijan", "greece", "sri-lanka", "georgia"].map((s) => COUNTRIES.find((c) => c.slug === s)!).filter(Boolean),
    sections: [
      { h: "Newly married? Bring the Nikah nama", p: ["Couples should carry an English translation of the Nikah nama or a NADRA marriage registration certificate — especially if the passport still shows the maiden name or father's name."] },
    ],
    faqs: [],
  },
];

for (const h of HUBS) {
  const n = h.countries?.length ?? 0;
  h.faqs = hubFaqs(h.countries ?? [], pickBank(["general", "travel"], Math.max(6, 22 - n)));
}

// ═════════════════════════════ SERVICES ═════════════════════════════
const SERVICES: Article[] = [
  {
    slug: "air-ticketing", kind: "service", eyebrow: "IATA ticketing",
    title: "Air Tickets from Pakistan — Cheap International Flights | VisaConsultancy.pk",
    h1: "International air tickets at agency rates",
    description: "Book international flights from Islamabad, Lahore, Karachi and Peshawar with fare checks across airlines, flexible dates and visa-friendly reservations.",
    lead: "We compare fares across PIA, Emirates, Qatar Airways, Turkish, Saudia, flydubai and more — and hold verifiable reservations for your visa file before you pay for a ticket.",
    sections: [
      { h: "What you get", list: ["Fare comparison across 20+ airlines", "Verifiable PNR reservations for visa applications", "Group and Umrah fares", "Date changes and refunds handled by us", "Baggage and transit-visa checks on every route"] },
      { h: "Visa-friendly booking", p: ["We never issue fake tickets. Reservations are real PNRs that embassies can verify. Once the visa is granted, we ticket at the best available fare."] },
    ],
    faqs: [
      { q: "Can you book a ticket only for my visa application?", a: "Yes — a genuine reservation (PNR) that's valid for the embassy's check, without paying the full fare." },
      { q: "Do you book from all Pakistani airports?", a: "Yes: Islamabad, Lahore, Karachi, Peshawar, Multan, Sialkot, Faisalabad and Quetta." },
      { q: "Can you check if I need a transit visa?", a: "Yes. We check every connection point before ticketing, especially routes through the UK, US, Europe and Australia." },
      { q: "Do you offer group fares?", a: "Yes, for 10+ passengers — weddings, Umrah groups, corporate travel." },
      { q: "How do I pay?", a: "Bank transfer, card or cash at our office, with a printed receipt." },
      ...pickBank(["travel", "agency"], 15),
    ],
    related: ["flight-hotel-reservation-for-visa", "travel-insurance", "hotel-booking"],
  },
  {
    slug: "hotel-booking", kind: "service", eyebrow: "Stays worldwide",
    title: "Hotel Booking for Visa & Holidays — Worldwide | VisaConsultancy.pk",
    h1: "Hotel bookings that work for your visa and your trip",
    description: "Confirmed hotel bookings for visa applications and holidays — flexible, cancellable reservations that match your itinerary.",
    lead: "Visa officers check that hotel dates match your itinerary. We book flexible, cancellable stays so your file is consistent and your money is safe.",
    sections: [
      { h: "Visa-ready reservations", list: ["Free-cancellation bookings wherever possible", "Every night of the stay covered", "Names exactly as in the passport", "Confirmation numbers embassies can verify"] },
    ],
    faqs: [
      { q: "Do embassies verify hotel bookings?", a: "Some do, especially Schengen missions. That's why we only use genuine, confirmed reservations." },
      { q: "Can I cancel after the visa?", a: "Yes, if it's a free-cancellation booking. We'll tell you the cancellation deadline." },
      { q: "Can you book Discover Qatar hotels?", a: "Yes — Qatar's arrival visa requires hotels booked through Discover Qatar, and we handle that." },
      { q: "Do you arrange family rooms?", a: "Yes, including connecting rooms and apartments for larger families." },
      ...pickBank(["travel", "agency"], 16),
    ],
    related: ["air-ticketing", "flight-hotel-reservation-for-visa"],
  },
  {
    slug: "travel-insurance", kind: "service", eyebrow: "Medical & trip cover",
    title: "Travel Insurance from Pakistan — Schengen €30,000 Cover | VisaConsultancy.pk",
    h1: "Travel insurance that meets embassy rules",
    description: "Schengen-compliant travel medical insurance (€30,000+) and worldwide cover for Pakistani travellers, issued the same day.",
    lead: "Schengen requires at least €30,000 medical cover. Other countries don't always require it — but hospital bills abroad can ruin a trip.",
    sections: [
      { h: "Policies we arrange", table: { head: ["Policy", "Typical use"], rows: [["Schengen medical", "Mandatory for Schengen visas (€30,000+)"], ["Worldwide medical", "UK, USA, Canada, Australia, Asia trips"], ["Family / multi-trip", "Frequent travellers and families"], ["Umrah / Ziyarat", "Pilgrimage groups"]] } },
    ],
    faqs: [
      { q: "Is travel insurance mandatory for Schengen?", a: "Yes. It must cover at least €30,000 in medical expenses and repatriation, valid in all Schengen states for your whole stay." },
      { q: "Can I get a refund if my visa is refused?", a: "Many insurers refund the premium on proof of visa refusal, minus an admin fee. We'll confirm before you buy." },
      { q: "How quickly is the policy issued?", a: "Usually the same day, as a PDF you can attach to your application." },
      { q: "Does insurance cover pre-existing conditions?", a: "Usually not, unless declared and specifically covered. Tell us about any conditions and we'll find suitable cover." },
      ...pickBank(["travel", "general"], 16),
    ],
    related: ["schengen-visa-from-pakistan", "schengen-visa-insurance-guide"],
  },
  {
    slug: "embassy-appointment-booking", kind: "service", eyebrow: "VFS · TLS · BLS · Embassies",
    title: "Embassy & VFS Appointment Booking in Pakistan | VisaConsultancy.pk",
    h1: "Embassy and visa-centre appointments, handled",
    description: "We book visa appointments at VFS Global, TLScontact, BLS and embassies in Islamabad, Lahore and Karachi — and prepare you for the day.",
    lead: "Appointment slots are the bottleneck for Schengen, UK and US visas. We monitor slots, book within the rules and prepare your file for the day.",
    sections: [
      { h: "How it works", steps: [{ t: "Profile check", d: "We confirm the right mission and visa category." }, { t: "Account set-up", d: "Official account created in your name, with your email." }, { t: "Slot booking", d: "We book the earliest suitable slot." }, { t: "Day-of checklist", d: "Printed file in the order the officer expects." }] },
      { h: "We don't sell slots", p: ["Buying or reselling appointment slots breaks visa-centre rules and can void your application. We book legitimately in your name."] },
    ],
    faqs: [
      { q: "Can you get an earlier US interview date?", a: "We monitor official availability and can request an expedite where you qualify, but no one can buy a faster slot." },
      { q: "Do I have to attend in person?", a: "Yes, for biometrics or interviews. Children under certain ages may be exempt from fingerprints." },
      { q: "Which cities have visa centres?", a: "Islamabad, Lahore and Karachi host most. The UK also has a centre in Mirpur. See our city pages for details." },
      ...pickBank(["general", "agency"], 17),
    ],
    related: ["vfs-global-pakistan-guide", "visa-consultant-in-islamabad"],
  },
  {
    slug: "umrah-packages", kind: "service", eyebrow: "Umrah 2026–27",
    title: "Umrah Packages from Pakistan 2026 — Visa, Hotels & Flights",
    h1: "Umrah packages with visa, hotels and flights",
    description: "Umrah packages from Islamabad, Lahore and Karachi including Umrah visa, Makkah and Madinah hotels, transport and flights. 15, 21 and 28-day options.",
    lead: "We arrange Umrah through licensed operators — visa, Nusuk permits, hotels near the Haramain, transport and flights in one package.",
    sections: [
      { h: "Package options", table: { head: ["Package", "Duration", "Hotels"], rows: [["Economy", "15 / 21 days", "1–2 km from Haram"], ["Standard", "15 / 21 days", "500–800 m"], ["Premium", "10–15 days", "Walking distance, 4–5 star"], ["Family", "Any", "Family rooms & apartments"]] } },
      { h: "Using a tourist visa for Umrah", p: ["If you hold a valid US, UK or Schengen visa, the Saudi tourist eVisa allows Umrah outside Hajj season — sometimes cheaper for independent travellers. We'll advise on both."] },
    ],
    faqs: [
      { q: "What vaccinations are needed for Umrah?", a: "Meningitis (ACWY) is required, and the polio certificate is required for travel from Pakistan." },
      { q: "Can women perform Umrah without a mahram?", a: "Saudi rules for adult women have relaxed in recent years; rules for under-18s differ. Ask us for current requirements." },
      { q: "How early should I book?", a: "6–8 weeks ahead; Ramadan and school holidays sell out much earlier." },
      { q: "Do I need a Nusuk permit?", a: "Yes — permits for Umrah and Rawdah visits are booked through the Nusuk app. We help set it up." },
      ...pickBank(["travel", "agency"], 16),
    ],
    related: ["saudi-arabia-visit-visa-from-pakistan", "air-ticketing"],
  },
  {
    slug: "holiday-tour-packages", kind: "service", eyebrow: "Visa + flights + hotels",
    title: "International Tour Packages from Pakistan 2026 | VisaConsultancy.pk",
    h1: "Holiday packages with the visa built in",
    description: "Turkey, Dubai, Malaysia, Thailand, Bali, Baku, Europe and Maldives tour packages from Pakistan — visa, flights, hotels and transfers.",
    lead: "A package where the visa is planned first and the itinerary second — so your bookings always match your file.",
    sections: [
      { h: "Popular packages", list: ["Baku 5 nights — eVisa, flights, hotel, city tour", "Turkey 7 nights — Istanbul + Cappadocia", "Malaysia & Singapore 7 nights", "Bali honeymoon 6 nights", "Thailand 6 nights — Bangkok + Phuket", "Maldives 4 nights — resort or local island", "Europe 10 nights — Paris, Switzerland, Italy"] },
    ],
    faqs: [
      { q: "Are visa fees included in packages?", a: "We quote packages with or without the visa — you'll see the official visa fee listed separately either way." },
      { q: "Can packages be customised?", a: "Every package is a starting point. Change dates, hotels, cities or add family." },
      { q: "What if my visa is refused?", a: "Bookings in our packages are refundable or changeable until the visa is granted wherever possible." },
      ...pickBank(["travel", "agency"], 17),
    ],
    related: ["honeymoon-destinations-from-pakistan", "cheapest-countries-to-visit-from-pakistan"],
  },
  {
    slug: "document-attestation", kind: "service", eyebrow: "MOFA · HEC · IBCC",
    title: "Document Attestation in Pakistan — MOFA, HEC, Embassy | VisaConsultancy.pk",
    h1: "Document attestation for travel and residence",
    description: "MOFA, HEC, IBCC, notary and embassy attestation for degrees, Nikah nama, birth certificates and FRCs — for visas and overseas use.",
    lead: "Family visas, residence permits and some visit visas need attested documents. We handle the queue at each office.",
    sections: [
      { h: "Documents we attest", list: ["Nikah nama / marriage registration certificate", "Birth certificates and FRC", "Degrees and transcripts (HEC/IBCC)", "Police character certificates", "Commercial invoices and business documents"] },
    ],
    faqs: [
      { q: "How long does MOFA attestation take?", a: "Typically a few working days, depending on the office and the document type." },
      { q: "Do I need attestation for a visit visa?", a: "Usually not, but some family-visit and Gulf sponsor visas ask for attested relationship documents." },
      { q: "Can you translate Urdu documents?", a: "Yes — certified English translations for Nikah nama and other Urdu documents." },
      ...pickBank(["general", "agency"], 17),
    ],
    related: ["family-visit-visa-guide", "sponsorship-letter-for-visa"],
  },
  {
    slug: "visa-refusal-review", kind: "service", eyebrow: "Second opinion",
    title: "Visa Refused? Refusal Letter Review & Re-application | VisaConsultancy.pk",
    h1: "Visa refused? Let's read the letter together",
    description: "Free first look at your visa refusal letter on WhatsApp, then a fixed-price re-application plan that addresses every reason.",
    lead: "A refusal letter tells you exactly what the officer wasn't convinced about. Re-applying without fixing those points usually ends the same way.",
    sections: [
      { h: "What we do", steps: [{ t: "Read the letter", d: "Free first look on WhatsApp." }, { t: "Map each reason", d: "Match every refusal ground to evidence." }, { t: "Rebuild the file", d: "New cover letter, fixed financials, clear ties." }, { t: "Re-apply", d: "Only when the file genuinely answers the refusal." }] },
      { h: "Common refusal codes", table: { head: ["Country", "What it usually means"], rows: [["UK — V 4.2", "Not satisfied you're a genuine visitor"], ["USA — 214(b)", "Insufficient ties to Pakistan"], ["Schengen — reason 2/9", "Purpose unclear / return doubted"], ["Canada — R179(b)", "Not satisfied you'll leave at end of stay"]] } },
    ],
    faqs: [
      { q: "Should I appeal or reapply?", a: "Visitor visas rarely have appeal rights; re-applying with a stronger file is usually the faster path." },
      { q: "How soon can I reapply?", a: "Usually immediately — but only when something material has changed or been better evidenced." },
      { q: "Will a refusal affect other countries?", a: "You must declare it when asked. A refusal followed by a well-explained approval elsewhere is fine." },
      ...pickBank(["general", "money"], 17),
    ],
    related: ["visa-rejection-reasons", "cover-letter-for-visa"],
  },
  {
    slug: "flight-hotel-reservation-for-visa", kind: "service", eyebrow: "For visa files",
    title: "Flight & Hotel Reservation for Visa (Verifiable) | VisaConsultancy.pk",
    h1: "Verifiable flight & hotel reservations for visa files",
    description: "Genuine, verifiable flight reservations and hotel bookings for your visa file, checked against your dates, with no full payment needed before the visa.",
    lead: "Embassies want to see a travel plan, not a paid ticket. A real reservation is enough — and safer.",
    sections: [
      { h: "Genuine reservations only", p: ["Every reservation we make is a real booking that shows in the airline or hotel system under your name. We check that your dates, names and itinerary match your application form before you submit."] },
    ],
    faqs: [
      { q: "How long is a reservation valid?", a: "Typically from a few days to a couple of weeks, depending on the airline. We time it around your submission date." },
      { q: "Will the embassy check it?", a: "They may. That's why we only issue real PNRs." },
      ...pickBank(["travel", "general"], 18),
    ],
    related: ["air-ticketing", "hotel-booking"],
  },
];

// ═════════════════════════════ GUIDES ═════════════════════════════
const g = (o: Omit<Article, "kind" | "faqs"> & { faqs: QA[]; bank?: string[] }): Article => ({
  ...o,
  kind: "guide",
  faqs: [...o.faqs, ...pickBank(o.bank ?? ["general"], 24 - o.faqs.length)],
});

const GUIDES: Article[] = [
  g({
    slug: "bank-statement-for-visa-pakistan", eyebrow: "Guide · Finances",
    title: "Bank Statement for Visa from Pakistan — How Much Balance? (2026)",
    h1: "Bank statements for visa applications: what officers actually look for",
    description: "How much bank balance do Pakistanis need for a visa? What a good 6-month statement looks like, maintenance certificates and how to explain deposits.",
    lead: "Embassies rarely publish a minimum balance. They read the story the statement tells: where money comes from, how it's spent, and whether it's really yours.",
    sections: [
      { h: "A strong statement", list: ["Six months, stamped or verifiable by the bank", "Regular salary or business credits", "Normal spending — bills, shopping, fuel", "A closing balance that comfortably covers the trip", "No large unexplained deposits near the application date"] },
      { h: "Working balance guides by destination", table: { head: ["Destination type", "Suggested closing balance (solo)"], rows: [["Gulf / Central Asia eVisas", "PKR 250,000 – 400,000"], ["Southeast Asia (Thailand, Malaysia, Bali)", "PKR 400,000 – 600,000"], ["Türkiye, Japan, Korea", "PKR 800,000 – 1,200,000"], ["Schengen & UK", "PKR 1,500,000+"], ["USA, Canada, Australia, NZ", "PKR 2,000,000+"]] } },
      { h: "Explaining a big deposit", p: ["Attach the proof with a one-line explanation: a property sale agreement, a gift deed from a parent, a business invoice. Unexplained lump sums are one of the top refusal reasons we see."] },
    ],
    faqs: [
      { q: "Is PKR 500,000 enough for a Schengen visa?", a: "Usually not for a solo traveller. Schengen missions look for funds of roughly €100 per day plus flights and hotels, with a healthy history." },
      { q: "Can I show my father's bank statement?", a: "Yes, with his sponsorship letter, CNIC and proof of relationship (FRC)." },
    ],
    bank: ["money", "general"],
    related: ["sponsorship-letter-for-visa", "visa-rejection-reasons"],
  }),
  g({
    slug: "visa-rejection-reasons", eyebrow: "Guide · Refusals · USA, UK, Schengen, Canada",
    title: "Visa Rejection Reasons: USA, UK, Schengen, Canada",
    h1: "Why USA, UK, Schengen, Canada and Australia visas get refused, and how to fix each reason",
    description: "Visa refusal reasons for Pakistanis, country by country: US 214(b), UK V 4.2, Schengen refusal grounds, Canada 179(b), Australia. What each one means and how to fix it.",
    lead: "Refusals from the strict countries follow a pattern. The letter names a legal ground; behind it is almost always travel history, ties to Pakistan or money that doesn't add up.",
    countries: ["united-states", "united-kingdom", "canada", "australia", "germany", "france", "italy", "spain"].map((x) => COUNTRIES.find((c) => c.slug === x)!).filter(Boolean),
    sections: [
      { h: "What we see in refused files from Pakistan", p: ["Most refused files we review for the USA, UK, Schengen, Canada and Australia are not missing a document. They fail because the officer can't see why the applicant will come back, or where the money came from.", "These are the five reasons that come up again and again:"], list: STRICT_REASONS },
      { h: "What the refusal letter says, country by country", table: { head: ["Country", "Ground on the letter", "What it means", "How to fix it"], rows: Object.values(GROUNDS).map((g) => [g.country, g.letter, g.means, g.fix]) } },
      { id: "usa", h: "USA: refused under 214(b)", p: [GROUNDS["united-states"].means, "A 221(g) slip is different: it means administrative processing or a missing document, not a final refusal. Send what was asked for and wait.", GROUNDS["united-states"].fix] },
      { id: "uk", h: "UK: refused under V 4.2", p: [GROUNDS["united-kingdom"].means, "UK officers read every page. A deposit of a few lakh a week before applying, with no sale deed, gift deed or invoice behind it, is enough on its own to refuse.", GROUNDS["united-kingdom"].fix] },
      { id: "schengen", h: "Schengen: the refusal form", p: [GROUNDS.schengen.means, `Across all Schengen states, ${SCHENGEN_PK_TOTAL.refusal}% of short-stay applications lodged in Pakistan were refused in 2025 (European Commission data), so a careful file matters more here than anywhere.`, GROUNDS.schengen.fix] },
      { id: "canada", h: "Canada: refused under 179(b)", p: [GROUNDS.canada.means, "Canada visitor refusals list check-boxes rather than a story. The GCMS notes, which you can order online, show what the officer actually wrote, and they often point to one fixable gap.", GROUNDS.canada.fix] },
      { id: "australia", h: "Australia and New Zealand: genuine visitor", p: [GROUNDS.australia.means, GROUNDS.australia.fix, `New Zealand: ${GROUNDS["new-zealand"].means} ${GROUNDS["new-zealand"].fix}`] },
      { id: "ireland", h: "Ireland: appeal within two months", p: [GROUNDS.ireland.means, GROUNDS.ireland.fix] },
      { id: "travel-history", h: "Fresh passport? Build travel history first", p: ["The single most common pattern we see: a first-ever application to the USA, UK, Canada or Australia on a new passport. Officers have no proof you have ever travelled and returned.", "Before a strict-country application, make five or six trips to easier destinations and come back on time each time. Keep every old passport and boarding pass."], steps: [{ t: "Start with eVisas", d: "Azerbaijan, Malaysia, Sri Lanka, Uzbekistan." }, { t: "Then sticker visas", d: "Thailand, Türkiye, the Gulf, China." }, { t: "Then a strong visa", d: "Schengen, Japan or South Korea." }, { t: "Then long-haul", d: "USA, UK, Canada, Australia." }] },
      { id: "asian-visas", h: "Asian visas: a different set of reasons", p: ["Malaysia, Thailand, China, Japan, Korea and other Asian sticker visas rarely refuse on ties. They refuse on paperwork. The four reasons we see most:"], list: ASIAN_REASONS },
      { h: "After a refusal: what to do in the first 30 days", steps: [{ t: "Read the letter", d: "Note every ground the officer ticked or quoted." }, { t: "Get the full reasons", d: "GCMS notes for Canada; the refusal form for Schengen; the letter itself for the UK." }, { t: "Fix, then reapply", d: "Answer each ground with a document. Reapplying with the same file gets the same answer." }, { t: "Declare it", d: "Every future form asks about refusals. Always answer yes." }] },
    ],
    faqs: [
      { q: "Does a refusal stay on my record?", a: "Yes. The USA, UK, Canada, Australia and Schengen states share data, and every form asks about past refusals. Always declare them: hiding one is treated as deception." },
      { q: "Can a refusal be reversed?", a: "Rarely for visitor visas. Schengen and Ireland allow an appeal; the UK, USA and Canada visitor routes mean a new, stronger application." },
      { q: "How long should I wait before reapplying after a US 214(b) refusal?", a: "There is no fixed waiting period, but reapplying with nothing changed usually ends the same way. Reapply when your job, income, family situation or travel history has genuinely changed." },
      { q: "What are GCMS notes for a Canada refusal?", a: "They are the officer's own notes on your file. You can order them online, and they usually explain the refusal far better than the letter does." },
      { q: "I have never travelled. Can I still get a UK or US visa?", a: "It is possible, but a fresh passport is the most common reason we see for refusals. Five or six trips to easier countries first make a strong-country application much more convincing." },
      { q: "Why was my Malaysia or Thailand visa refused?", a: "Asian sticker visas are usually refused on paperwork: a bank statement that doesn't meet the embassy's rule, missing salary slips or NOC, no NTN or tax returns for business owners, or a flagged passport." },
    ],
    bank: ["general", "money"],
    related: ["visa-refusal-review", "travel-history-for-visa", "bank-statement-for-visa-pakistan", "cover-letter-for-visa", "us-visa-ds-160-guide-pakistan", "uk-visit-visa-checklist-pakistan"],
  }),
  g({
    slug: "visa-interview-tips", eyebrow: "Guide · Interviews",
    title: "Visa Interview Tips for Pakistanis — US B1/B2 & Embassy Interviews",
    h1: "Visa interview tips that actually help",
    description: "How to prepare for a US visa interview or embassy interview from Pakistan: common questions, how to answer, and mistakes to avoid.",
    lead: "Interviews are short — often two minutes. Officers decide on clarity and consistency, not on the thickness of your file.",
    sections: [
      { h: "Questions you'll almost certainly hear", list: ["What is the purpose of your trip?", "How long will you stay?", "Who will you stay with?", "What do you do in Pakistan? How much do you earn?", "Who is paying for the trip?", "Have you travelled abroad before?"] },
      { h: "How to answer", p: ["Short, specific, true. 'I'm visiting my sister in Houston for her son's graduation from 10 to 28 May; I'm a software engineer at a Lahore company and my leave is approved.' That's a complete answer."] },
    ],
    faqs: [
      { q: "Can I answer in Urdu?", a: "Many embassies offer interpretation or have Urdu-speaking officers. Speak in whichever language you're most clear in." },
      { q: "Should I bring all my documents?", a: "Bring them, organised, but only hand over what's asked for." },
    ],
    related: ["united-states-visit-visa-from-pakistan", "visa-rejection-reasons"],
  }),
  g({
    slug: "cover-letter-for-visa", eyebrow: "Guide · Letters",
    title: "Cover Letter for Visa Application — Sample for Pakistani Applicants",
    h1: "How to write a visa cover letter (with a structure that works)",
    description: "Visa cover letter structure for Pakistani applicants — purpose, itinerary, funding and ties — for Schengen, UK, Canada and Asia visas.",
    lead: "A good cover letter answers the officer's questions before they ask: who, why, when, who pays, and why you'll return.",
    sections: [
      { h: "Five paragraphs", steps: [{ t: "Who you are", d: "Name, passport number, job and city." }, { t: "Purpose & dates", d: "What you'll do, exact dates and places." }, { t: "Funding", d: "Who pays and from what income." }, { t: "Ties", d: "Job, family, property, studies in Pakistan." }, { t: "Documents enclosed", d: "A short list, matching your file." }] },
      { h: "What not to do", list: ["Don't copy a template word for word — officers have seen it", "Don't exaggerate income or assets", "Don't promise things you can't prove", "Keep it to one page"] },
    ],
    faqs: [
      { q: "Should the cover letter be signed?", a: "Yes — sign and date it. Business visitors should use company letterhead." },
      { q: "Is a cover letter mandatory?", a: "Not everywhere, but it helps almost every file." },
    ],
    related: ["sponsorship-letter-for-visa", "bank-statement-for-visa-pakistan"],
  }),
  g({
    slug: "sponsorship-letter-for-visa", eyebrow: "Guide · Sponsors",
    title: "Sponsorship Letter for Visa — Family Sponsor from Pakistan",
    h1: "Sponsoring a family member's trip: letters and evidence",
    description: "How to sponsor a visit visa for a family member from Pakistan: what the sponsorship letter must say and the documents to attach.",
    lead: "Parents, spouses and children can sponsor each other's travel. The letter is simple; the evidence behind it is what matters.",
    sections: [
      { h: "The sponsor attaches", list: ["Sponsorship letter (signed, dated)", "CNIC copy", "6-month bank statement + maintenance certificate", "Proof of income (salary slips, tax returns, business docs)", "Proof of relationship (FRC, Nikah nama, B-Form)"] },
    ],
    faqs: [
      { q: "Can a friend sponsor me?", a: "Possible but weaker. Close family sponsorship is much more readily accepted." },
      { q: "Can an overseas relative sponsor me?", a: "Yes — with their invitation, status abroad, income proof and address. Some countries have formal forms (e.g. Germany's Verpflichtungserklärung)." },
    ],
    bank: ["money", "general"],
    related: ["family-visit-visa-guide", "bank-statement-for-visa-pakistan"],
  }),
  g({
    slug: "polio-certificate-for-travel-pakistan", eyebrow: "Guide · Health",
    title: "Polio Certificate for Travel from Pakistan — How to Get It (NIMS)",
    h1: "Polio vaccination certificate for international travel",
    description: "How Pakistani travellers get the polio vaccination certificate required to leave the country — where, when, and how it's verified.",
    lead: "Pakistan requires outbound travellers to carry a polio vaccination certificate, and airlines or immigration may check it.",
    sections: [
      { h: "How to get it", steps: [{ t: "Visit a designated centre", d: "Government hospitals and designated vaccination counters." }, { t: "Bring your CNIC & passport", d: "The certificate is linked to your passport." }, { t: "Get the dose", d: "Oral polio vaccine is given if needed." }, { t: "Download the certificate", d: "From NIMS, with a verifiable QR code." }] },
      { h: "Timing", p: ["Get it at least 4 weeks before departure where possible; validity limits apply, so don't get it many months early."] },
    ],
    faqs: [
      { q: "Is the polio certificate needed for every country?", a: "It's a requirement for leaving Pakistan, and some destinations also ask for it." },
      { q: "Do children need it too?", a: "Yes, all travellers including children." },
    ],
    related: ["first-time-travel-abroad-from-pakistan", "umrah-packages"],
  }),
  g({
    slug: "visa-photo-requirements", eyebrow: "Guide · Photos",
    title: "Visa Photo Size by Country — Schengen, US, UK, Japan (Pakistan)",
    h1: "Visa photo requirements by country",
    description: "Visa photo sizes and rules for Schengen (35×45 mm), US (2×2 in), Japan (45×45 mm), China, Canada and more — for Pakistani applicants.",
    lead: "Photo rejections are entirely avoidable. Each country has its own size and background rules.",
    sections: [
      { h: "Sizes at a glance", table: { head: ["Country", "Size", "Background"], rows: [["Schengen countries", "35×45 mm", "Light grey or white"], ["United States", "51×51 mm (2×2 in)", "White"], ["Japan", "45×45 mm", "Plain, light"], ["China", "33×48 mm", "White"], ["Canada", "35×45 mm", "White / light"], ["UK", "Digital photo at VFS", "—"]] } },
      { h: "Universal rules", list: ["Taken within the last 6 months", "No glasses", "Neutral expression, mouth closed", "Head covering for religious reasons is fine if the face is fully visible"] },
    ],
    faqs: [
      { q: "Can I wear hijab in visa photos?", a: "Yes, for religious reasons, as long as the face from chin to forehead is clearly visible." },
      { q: "Can I use a phone photo?", a: "For some eVisas, yes, if it meets the spec. For sticker visas, use a studio photo." },
    ],
    related: ["schengen-visa-from-pakistan", "japan-visit-visa-from-pakistan"],
  }),
  g({
    slug: "travel-history-for-visa", eyebrow: "Guide · Travel history",
    title: "How Travel History Helps Your Visa — Build It the Smart Way",
    h1: "Building travel history the smart way",
    description: "Why travel history matters for UK, Schengen, US and Canada visas — and which easy-visa trips build a strong record for Pakistanis.",
    lead: "A passport with stamps from countries you visited and returned from is one of the strongest signals you can give an officer. Before applying to the USA, UK, Canada or Australia, aim for five or six trips to easier countries.",
    sections: [
      { h: "A sensible ladder", steps: [{ t: "Start close", d: "Azerbaijan, Malaysia, Sri Lanka, Uzbekistan." }, { t: "Then broaden", d: "Thailand, Türkiye, the Gulf." }, { t: "Then strong visas", d: "Schengen, UK, Japan." }, { t: "Then long-haul", d: "USA, Canada, Australia." }] },
      { h: "Keep proof", p: ["Keep old passports, boarding passes and visa copies. Attach them to every new application."] },
    ],
    faqs: [
      { q: "Does Umrah count as travel history?", a: "Yes. Any trip where you followed visa rules and returned on time counts." },
      { q: "I lost my old passport — what now?", a: "Request travel history from FIA's immigration records where possible, and keep copies of any visas you still have." },
    ],
    related: ["easiest-visa-countries-for-pakistani", "first-time-travel-abroad-from-pakistan"],
  }),
  g({
    slug: "noc-for-visa-government-employees", eyebrow: "Guide · Employees",
    title: "NOC for Visa — Government & Private Employees in Pakistan",
    h1: "NOC and employment letters for visa applications",
    description: "What an NOC or employment letter for a visa should include, for government and private employees in Pakistan, with a checklist.",
    lead: "An employment letter is a 'ties' document: it proves you have a job waiting for you.",
    sections: [
      { h: "What it should say", list: ["Your name, CNIC, designation and joining date", "Monthly salary", "Approved leave dates", "Confirmation you'll resume work afterwards", "Signed and stamped on letterhead with contact details"] },
      { h: "Government employees", p: ["Government servants generally need a formal NOC from their department, plus leave sanction. It's one of the strongest ties documents."] },
    ],
    faqs: [
      { q: "Do private employees need an NOC?", a: "Not an official NOC, but an employment and leave letter on letterhead is expected." },
      { q: "What if I'm self-employed?", a: "Use business registration, tax returns, and business bank statements instead." },
    ],
    related: ["cover-letter-for-visa", "visa-for-freelancers-pakistan"],
  }),
  g({
    slug: "family-visit-visa-guide", eyebrow: "Guide · Families",
    title: "Family Visa Guide: Visiting Relatives from Pakistan (2026)",
    h1: "Visiting family abroad: the complete guide",
    description: "How Pakistanis apply to visit children, siblings or parents in the UK, Canada, USA, Europe and the Gulf: invitations, host documents and ties.",
    lead: "Family visits are the most common reason Pakistanis travel abroad — and the host's documents matter as much as yours.",
    sections: [
      { h: "Host documents", list: ["Invitation letter with dates and accommodation", "Host's passport and visa/residence status", "Host's proof of address", "Host's income proof (if supporting the trip)", "Proof of relationship"] },
      { h: "Country quirks", table: { head: ["Country", "Special requirement"], rows: [["Germany", "Formal obligation letter (Verpflichtungserklärung) helps"], ["Canada", "Host's status and income; family information form"], ["UK", "Host's details and status; no formal sponsor form"], ["Kuwait", "Sponsor's salary band matters"]] } },
    ],
    faqs: [
      { q: "Can parents visit children studying abroad?", a: "Yes. Include the student's enrolment letter and the parents' own ties and funds." },
      { q: "Can grandchildren travel with grandparents?", a: "Yes, with a consent letter from both parents and their CNIC copies." },
    ],
    related: ["sponsorship-letter-for-visa", "canada-visit-visa-from-pakistan"],
  }),
  g({
    slug: "how-to-check-visa-status", eyebrow: "Guide · Tracking",
    title: "How to Check Visa Status from Pakistan — VFS, TLS, IRCC, CEAC",
    h1: "How to track your visa application",
    description: "How to check visa application status for UK, Schengen, USA, Canada, Australia and eVisas from Pakistan — with the right tracking site for each.",
    lead: "Tracking sites differ by country, and many 'status checker' websites are unofficial. Here's where to look.",
    sections: [
      { h: "Where to track", table: { head: ["Visa", "Where"], rows: [["UK", "VFS Global tracking + UKVI emails"], ["Schengen", "VFS / TLS / BLS tracking with your reference"], ["USA", "CEAC status (ceac.state.gov)"], ["Canada", "IRCC online account"], ["Australia", "ImmiAccount"], ["eVisas", "The same official portal you applied on"]] } },
    ],
    faqs: [
      { q: "What does 'administrative processing' mean (US)?", a: "Your case needs extra checks after the interview. It can take weeks; there's no way to speed it up." },
      { q: "Status says 'dispatched' — is my visa approved?", a: "Not necessarily. It means the passport is on its way back; the decision is inside." },
    ],
    related: ["vfs-global-pakistan-guide", "embassy-appointment-booking"],
  }),
  g({
    slug: "vfs-global-pakistan-guide", eyebrow: "Guide · Visa centres",
    title: "VFS Global Pakistan Guide — Islamabad, Lahore, Karachi Centres",
    h1: "Visa centres in Pakistan: VFS, TLS, BLS and CVASC explained",
    description: "Which visa centre handles which country in Pakistan — VFS Global, TLScontact, BLS, CVASC — what to bring and how appointments work.",
    lead: "Most embassies outsource the paperwork to visa centres. The centre collects documents and biometrics; the embassy decides.",
    sections: [
      { h: "Who handles what (common examples)", table: { head: ["Centre", "Countries (examples)"], rows: [["VFS Global", "UK, Canada, Netherlands, South Africa and others"], ["TLScontact", "France"], ["BLS International", "Spain"], ["CVASC", "China"]] } },
      { h: "On the day", list: ["Arrive 15 minutes early — not earlier", "Bring the appointment letter and printed checklist", "Phones are often not allowed inside", "Only the applicant (and guardians for minors) may enter"] },
    ],
    faqs: [
      { q: "Can the visa centre approve my visa?", a: "No. Visa centres only collect applications; the embassy or immigration department decides." },
      { q: "Are optional VFS services worth it?", a: "Courier and SMS can be useful. Premium lounges don't affect the decision." },
    ],
    related: ["embassy-appointment-booking", "how-to-check-visa-status"],
  }),
  g({
    slug: "first-time-travel-abroad-from-pakistan", eyebrow: "Guide · First trip",
    title: "First Time Travelling Abroad from Pakistan? Complete Checklist",
    h1: "First trip abroad from Pakistan: the complete checklist",
    description: "Everything first-time Pakistani travellers need: passport, polio certificate, visa, forex, protector rules, airport steps and what immigration asks.",
    lead: "Your first international trip is easier than it looks. Follow this checklist and the airport will be routine.",
    sections: [
      { h: "Before you go", list: ["Passport valid 6+ months", "Visa printed (or eVisa PDF)", "Polio certificate", "Return ticket and hotel booking", "Debit card activated for international use", "Some foreign currency in cash"] },
      { h: "At the airport", steps: [{ t: "Check-in", d: "Airline checks passport, visa and polio certificate." }, { t: "FIA immigration", d: "Answer clearly: purpose, duration, return date." }, { t: "Security", d: "Liquids under 100 ml in a clear bag." }, { t: "Board", d: "Keep documents in your hand luggage." }] },
    ],
    faqs: [
      { q: "Will FIA stop me at the airport?", a: "FIA may ask questions, especially of first-time travellers on visit visas. Carry your return ticket, hotel booking and funds." },
      { q: "Which country is best for a first trip?", a: "Azerbaijan, Malaysia, Sri Lanka and Uzbekistan are simple, short and affordable." },
    ],
    bank: ["travel", "general"],
    related: ["easiest-visa-countries-for-pakistani", "polio-certificate-for-travel-pakistan"],
  }),
  g({
    slug: "schengen-visa-insurance-guide", eyebrow: "Guide · Schengen",
    title: "Schengen Travel Insurance from Pakistan — €30,000 Rule Explained",
    h1: "Schengen travel insurance explained",
    description: "What Schengen travel insurance must cover (€30,000, all states, full stay), how to buy it in Pakistan and refund rules if refused.",
    lead: "Schengen insurance is non-negotiable. Get these three details right and it will never be a problem.",
    sections: [
      { h: "The three rules", list: ["At least €30,000 medical and repatriation cover", "Valid in all Schengen states", "Covers every day of your stay (add a buffer day)"] },
    ],
    faqs: [
      { q: "Can I buy insurance after the visa?", a: "No — it must be submitted with the application." },
      { q: "Is annual multi-trip insurance accepted?", a: "Yes, if it meets the €30,000 minimum and covers your dates." },
    ],
    bank: ["travel", "general"],
    related: ["travel-insurance", "schengen-visa-from-pakistan"],
  }),
  g({
    slug: "visa-for-freelancers-pakistan", eyebrow: "Guide · Freelancers",
    title: "Visa for Freelancers in Pakistan — Prove Income Without a Payslip",
    h1: "Freelancers: how to prove income for a visa",
    description: "How Pakistani freelancers and remote workers prove income for visas: Payoneer statements, client contracts, FBR registration and PSEB.",
    lead: "No employer letter? No problem. Freelancers prove ties and income with a different set of documents.",
    sections: [
      { h: "Your evidence pack", list: ["Payoneer / Wise / bank statements showing regular receipts", "Profiles on Upwork, Fiverr etc. with earnings", "Client contracts or invoices", "FBR registration and tax returns", "PSEB freelancer registration if you have it"] },
    ],
    faqs: [
      { q: "Do embassies accept Payoneer statements?", a: "Yes, alongside your Pakistani bank statement showing the funds arriving." },
      { q: "I have no tax return — will I be refused?", a: "Not automatically, but filing returns substantially strengthens your file." },
    ],
    bank: ["money", "general"],
    related: ["bank-statement-for-visa-pakistan", "noc-for-visa-government-employees"],
  }),
  g({
    slug: "business-visa-invitation-letter", eyebrow: "Guide · Business",
    title: "Business Visa Invitation Letter — Pakistani Traders & Exporters",
    h1: "Business visits: invitations and trade-fair visas",
    description: "How Pakistani business owners and exporters apply for business visas: invitation letters, chamber letters, trade fairs (Canton Fair) and company documents.",
    lead: "Business visas are often easier than tourist visas — if the invitation and your company documents line up.",
    sections: [
      { h: "Your file", list: ["Invitation from the foreign company (letterhead, signed, with registration number)", "Your company's registration (SECP / FBR / chamber membership)", "Chamber of Commerce recommendation letter", "Proof of existing trade (invoices, LCs, GD forms)", "Company bank statement"] },
    ],
    faqs: [
      { q: "Do trade fairs provide invitations?", a: "Many do — e.g. buyer registration for the Canton Fair in China generates an invitation." },
      { q: "Can I attend meetings on a tourist visa?", a: "Short meetings are often allowed, but use a business visa if business is the main purpose." },
    ],
    related: ["china-visit-visa-from-pakistan", "cover-letter-for-visa"],
  }),
  g({
    slug: "how-to-avoid-visa-scams-pakistan", eyebrow: "Guide · Safety",
    title: "How to Avoid Visa Scams in Pakistan — 10 Red Flags",
    h1: "Ten red flags of a visa scam",
    description: "How to spot fake visa agents in Pakistan: guaranteed visas, work visas on visit visas, fake tickets and other red flags — and how to check an agency.",
    lead: "Every year, Pakistanis lose savings to fake agents. These red flags will protect you.",
    sections: [
      { h: "Red flags", list: ["'100% guaranteed visa'", "Work permit 'on a visit visa'", "Huge cash advance with no receipt", "No physical office or a different name on receipts", "Pressure to sign or pay today", "Asking you to lie on forms", "Fake bank statements or tickets", "Refusal to show the official fee", "Only a WhatsApp number, no landline", "'Inside contact at the embassy'"] },
      { h: "Where to report", p: ["Report fraud to FIA's cybercrime and anti-human-trafficking wings. Keep receipts, chats and payment records."] },
    ],
    faqs: [
      { q: "Is a 'visa guaranteed or money back' offer genuine?", a: "No consultant controls the decision. Money-back offers usually hide large non-refundable charges." },
      { q: "How do I verify an agency?", a: "Visit the office, check registrations, ask for written prices and receipts, and read long-term reviews." },
    ],
    bank: ["agency", "general"],
    related: ["visa-rejection-reasons"],
  }),
];

// ═════════════════════════════ CITIES ═════════════════════════════
const city = (o: { title?: string; h1?: string; description?: string; more?: Section[]; related?: string[]; slug: string; city: string; lead: string; centres: string[][]; airport: string; extra: Section; faqs: QA[] }): Article => ({
  slug: o.slug,
  kind: "city",
  eyebrow: `Visa consultant · ${o.city}`,
  title: o.title ?? `Visa Consultant in ${o.city} — Visit Visas, Fees & Appointments`,
  h1: o.h1 ?? `Visa consultant in ${o.city}`,
  description: o.description ?? `Visit-visa help for ${o.city} residents: which visa centres and embassies serve ${o.city}, fixed service prices, and WhatsApp support.`,
  lead: o.lead,
  sections: [
    { h: `Visa centres & missions serving ${o.city}`, table: { head: ["Centre / mission", "What it handles"], rows: o.centres } },
    { h: "Nearest international airport", p: [o.airport] },
    o.extra,
    ...(o.more ?? []),
    { h: `How we serve ${o.city} clients`, steps: [{ t: "WhatsApp first", d: "Send your passport page and travel dates." }, { t: "Personal checklist", d: "Made for your profile and destination." }, { t: "File review", d: "Online or at our Islamabad office." }, { t: "Submission", d: `At the centre that serves ${o.city}.` }] },
  ],
  faqs: [...o.faqs, ...pickBank(["agency", "general"], 22 - o.faqs.length)],
  related: o.related ?? ["embassy-appointment-booking", "vfs-global-pakistan-guide"],
});

const CITIES: Article[] = [
  city({
    slug: "visa-consultant-in-islamabad", city: "Islamabad",
    title: "Best Visa Consultants in Islamabad — Blue Area",
    h1: "Best visa consultants in Islamabad: Blue Area office, published prices",
    description: `Visa consultants and agents in Blue Area, Islamabad: published PKR fees, walk-ins welcome, authorised drop box for ${DROPBOX.countries.length} countries.`,
    more: [
      { h: "Our visa consultancy fees in Islamabad", p: ["One published price per country, with no packages. For visa countries such as Malaysia and Thailand the price includes the embassy fee; for Schengen, UK, USA and Canada files the embassy fee is paid separately. Our most requested destinations:"],
        table: { head: ["Destination", "Our price", "Embassy fee"], rows: ["malaysia", "thailand", "japan", "germany", "italy", "united-kingdom", "united-states", "canada"].map((s) => COUNTRIES.find((c) => c.slug === s)!).map((c) => [c.name, priceText(priceFor(c)), includesOfficial(priceFor(c)) ? "Included" : `${feeText(c.fee)}, paid separately`]) } },
      { h: "Authorised drop box in Islamabad", p: [`Through our sister company ${DROPBOX.company} we work as an authorised visa drop box for ${dropboxList()}. We check the file at our Blue Area office before it is lodged. For other countries you submit at the visa centre or embassy yourself, and we book the appointment.`] },
      { h: "How to find us", p: ["We are on Fazal-e-Haq Road in Blue Area, in Aaly Plaza, Block E, Office # 3. Our Visit us page has the map and a button for turn-by-turn directions from wherever you are. Message us on WhatsApp before you leave so a consultant is free when you arrive."] },
      { h: "How to choose the best visa agent in Islamabad", list: ["Visit the office before paying anything", "Ask for the service fee and the embassy fee in writing, separately", "Check that forms are filed in your own name and email", "Read the agency's reviews on Google Maps", "Walk away from anyone who guarantees a visa or offers to arrange a bank statement"] },
    ],
    related: ["embassy-appointment-booking", "vfs-global-pakistan-guide", "how-to-avoid-visa-scams-pakistan", "schengen-visa-from-pakistan"],
    lead: "Islamabad is where the embassies are. Our office is in the Blue Area, minutes from the Diplomatic Enclave and the main visa centres.",
    centres: [["Diplomatic Enclave embassies", "Most countries' visa sections, incl. US Embassy interviews"], ["VFS Global Islamabad", "UK, Canada and several European countries"], ["TLScontact Islamabad", "France"], ["BLS International Islamabad", "Spain"], ["CVASC Islamabad", "China"]],
    airport: "Islamabad International Airport (ISB), about 30–40 minutes from Blue Area — direct flights to the Gulf, UK, Türkiye, China, Baku and Tashkent.",
    extra: { h: "Visit our office", p: ["Office # 3, Aaly Plaza, Fazal-e-Haq Road, Block E, G-6/2 Blue Area. Walk-ins welcome Monday to Saturday, 10 AM – 7 PM; appointments avoid waiting."] },
    faqs: [
      { q: "Where is your Islamabad office?", a: "Office # 3, Aaly Plaza, Fazal-e-Haq Road, Block E, G-6/2 Blue Area, Islamabad." },
      { q: "Can I enter the Diplomatic Enclave myself?", a: "Access is controlled; you'll usually need an appointment letter or use the shuttle service. We'll tell you exactly how for your embassy." },
      { q: "Do you offer document pickup in Islamabad?", a: "Yes, on request in Islamabad and Rawalpindi. Ask on WhatsApp." },
    ],
  }),
  city({
    slug: "visa-consultant-in-rawalpindi", city: "Rawalpindi",
    lead: "Rawalpindi residents are served by the Islamabad embassies and visa centres — about 30 minutes from Saddar or Bahria Town to our Blue Area office.",
    centres: [["Islamabad Diplomatic Enclave", "Embassy visa sections and interviews"], ["VFS / TLS / BLS Islamabad", "UK, Canada, France, Spain and others"], ["CVASC Islamabad", "China"]],
    airport: "Islamabad International Airport (ISB) is the closest — around 30 minutes from Rawalpindi's motorway side.",
    extra: { h: "Pindi-specific tips", list: ["Avoid peak traffic on Murree Road when travelling to appointments", "The metro bus to Islamabad's Blue Area stops near our office", "Document pickup on request across Rawalpindi Cantt and Bahria Town"] },
    faqs: [
      { q: "Is there a visa centre in Rawalpindi?", a: "Most international visa centres are in Islamabad; Rawalpindi residents use those." },
      { q: "How do I get to your office from Saddar?", a: "Take the Metro Bus to the Blue Area stops; our office is a short walk away." },
    ],
  }),
  city({
    slug: "visa-consultant-in-lahore", city: "Lahore",
    lead: "Lahore has its own visa centres for the UK, Schengen countries, Canada and China — so most Lahori clients never need to travel to Islamabad.",
    centres: [["VFS Global Lahore", "UK, Canada and several European countries"], ["TLScontact Lahore", "France"], ["BLS International Lahore", "Spain"], ["CVASC Lahore", "China"], ["US Consulate Lahore", "Limited services — US visitor-visa interviews are held in Islamabad or Karachi"]],
    airport: "Allama Iqbal International Airport (LHE) — direct flights to the Gulf, Baku, Tashkent, Bangkok, Kuala Lumpur and London.",
    extra: { h: "Lahore clients, remote service", p: ["We handle Lahore files fully online: checklist on WhatsApp, documents by email, and a final file review on video before you go to the centre in Lahore."] },
    faqs: [
      { q: "Can I do biometrics in Lahore for a UK visa?", a: "Yes, VFS Global has a UK centre in Lahore." },
      { q: "Do I need to come to Islamabad?", a: "Only for embassy interviews held in Islamabad (e.g. US visitor visas). Most other visas can be submitted in Lahore." },
    ],
  }),
  city({
    slug: "visa-consultant-in-karachi", city: "Karachi",
    lead: "Karachi hosts consulates for many countries — including the US — plus visa centres for the UK, Schengen states, Canada and China.",
    centres: [["US Consulate General Karachi", "US visitor-visa interviews"], ["VFS Global Karachi", "UK, Canada and several European countries"], ["TLScontact Karachi", "France"], ["BLS International Karachi", "Spain"], ["CVASC Karachi", "China"], ["Consulates of Saudi Arabia, Türkiye, Iran and others", "Country-specific services"]],
    airport: "Jinnah International Airport (KHI) — Pakistan's busiest, with the widest range of direct routes to the Gulf, Sri Lanka and beyond.",
    extra: { h: "Why Karachi files differ", p: ["US visitor interview waits have often been shorter in Karachi than Islamabad. If you live in Sindh or Balochistan, Karachi is your post for US interviews."] },
    faqs: [
      { q: "Can I have my US interview in Karachi?", a: "Yes. Karachi's Consulate General conducts US visitor-visa interviews." },
      { q: "Is Karachi–Muscat a good short trip?", a: "Yes — it's one of Pakistan's shortest international flights, and Oman's eVisa is online." },
    ],
  }),
  city({
    slug: "visa-consultant-in-peshawar", city: "Peshawar",
    lead: "Peshawar residents use Islamabad's embassies and visa centres for most visas — about two hours on the M-1 — while some neighbours have consulates in Peshawar.",
    centres: [["Iranian Consulate Peshawar", "Iran visas incl. Ziyarat"], ["Afghan Consulate Peshawar", "Afghanistan"], ["Islamabad visa centres", "UK, Schengen, Canada, China and others"]],
    airport: "Bacha Khan International Airport (PEW) — direct flights to the Gulf; long-haul routes connect via Dubai, Doha or Istanbul.",
    extra: { h: "Gulf travel from KP", p: ["Many KP families travel to the UAE and Saudi Arabia. Gulf visas are electronic, so we can process them entirely online for Peshawar clients."] },
    faqs: [
      { q: "Do I need to come to Islamabad for a UK visa?", a: "Yes, biometrics are given at a VFS centre — Islamabad is closest to Peshawar." },
      { q: "Can I get an Iran visa in Peshawar?", a: "Yes, the Iranian Consulate in Peshawar processes visas after the online application." },
    ],
  }),
  city({
    slug: "visa-consultant-in-faisalabad", city: "Faisalabad",
    lead: "Faisalabad has no international visa centres, so applications are submitted in Lahore or Islamabad — but most of the preparation can be done from home.",
    centres: [["Lahore visa centres (≈ 2 h)", "UK, Schengen, Canada, China"], ["Islamabad embassies (≈ 3.5 h)", "Embassy-only visas and US interviews"]],
    airport: "Faisalabad International Airport (LYP) — Gulf flights; for wider choice use Lahore (LHE).",
    extra: { h: "For textile exporters", p: ["Faisalabad's textile exporters often need business visas to Europe, China and Türkiye. We check chamber letters, invitation letters and company files for trade-fair travel before they are submitted."] },
    faqs: [
      { q: "Is there a VFS centre in Faisalabad?", a: "No — Faisalabad residents use the Lahore or Islamabad centres." },
      { q: "Can you help exporters with business visas?", a: "Yes — chamber letters, invitations and company documents for trade fairs." },
    ],
  }),
];



// ── Added to mirror a full agency structure: visa-type services, Oceania hub, more guides ──
const C = (...slugs: string[]) => slugs.map((s) => COUNTRIES.find((c) => c.slug === s)).filter(Boolean) as Country[];

SERVICES.unshift(
  {
    slug: "visit-visa", kind: "service", eyebrow: "Tourist & visit visas",
    title: "Visit Visa & Tourist Visa Services in Islamabad | VisaConsultancy.pk",
    h1: "Visit and tourist visa services for Pakistani passport holders",
    description: "Visit visa help from our Blue Area, Islamabad office: country checklists, bank-statement review, cover letters, verifiable bookings and appointment booking. Fixed prices.",
    lead: "A visit visa is judged on three things: a believable reason to travel, the money to pay for it, and reasons to come home. Our job is to make all three obvious on paper.",
    sections: [
      { h: "What the service covers", list: ["A checklist built for your job, income and travel history", "Bank statement and maintenance-certificate review before you submit", "Cover letter and itinerary review", "Genuine, verifiable flight and hotel reservations", "Form filling in your own name and email", "Appointment booking and a document-order check the day before"] },
      { h: "How long it takes", table: { head: ["Visa type", "Typical turnaround"], rows: [["eVisas (Azerbaijan, Malaysia, Türkiye e-Visa, Sri Lanka ETA)", "2–10 working days"], ["Gulf visit visas", "3–10 working days"], ["Schengen, UK, Japan, Korea", "2–6 weeks after the appointment"], ["USA, Canada, Australia", "Weeks to months, depending on interview or biometrics queues"]] } },
      { h: "What we will not do", p: ["We don't sell 'guaranteed' visas, fake bank statements or unverifiable tickets. Embassies decide, and a refusal for false documents can follow you for years. If your profile is weak, we say so and tell you what to build first."] },
    ],
    faqs: [
      { q: "What is the difference between a visit visa and a tourist visa?", a: "For most countries they're the same short-stay category. Some (like the UK) call it a 'Standard Visitor' visa and cover tourism, family visits and short business meetings under one visa." },
      { q: "Can I apply for a visit visa without a job?", a: "Yes, if a sponsor (usually a parent or spouse) supports the trip with their own documents, or you can show business or rental income." },
      { q: "Do you file the application in my name?", a: "Always — in your name and with your email address, so you keep full control of the account." },
    ],
    related: ["pricing", "bank-statement-for-visa-pakistan", "cover-letter-for-visa"],
  },
  {
    slug: "family-visit-visa", kind: "service", eyebrow: "Visiting relatives",
    title: "Family Visit Visa from Pakistan — Invitation & Sponsor Help | VisaConsultancy.pk",
    h1: "Family visit visas: visiting children, parents and relatives abroad",
    description: "Visiting family in the UK, Gulf, Europe, USA or Canada from Pakistan: invitation letters, sponsor documents, proof of relationship and what officers check.",
    lead: "Visiting a son in Dubai or a daughter in Manchester is one of the most common reasons Pakistanis travel. These files succeed when the host's paperwork is as strong as yours.",
    sections: [
      { h: "From your relative abroad", list: ["Invitation letter: who you are, dates, where you'll stay, who pays", "Copy of their passport and visa, residence permit or citizenship", "Proof of their income — payslips, employment letter, tax return", "Proof of address — tenancy agreement or utility bill", "For Gulf visas: the host's salary and profession must meet the sponsorship rule"] },
      { h: "From you", list: ["Passport and CNIC", "Family Registration Certificate (FRC) from NADRA to prove the relationship", "Your own ties at home — job, property, other family", "Your bank statement, even if the host is paying"] },
      { h: "Where we see refusals", p: ["Invitations that don't match the form, hosts on temporary visas who can't legally sponsor, and parents with no visible ties at home. We read both sides of the file before anything is submitted."] },
    ],
    faqs: [
      { q: "Can my son in Dubai sponsor my visit visa?", a: "Yes, if his salary and job category meet the UAE's residence-sponsorship rules. Otherwise a tourist visa through an airline or agent is the usual route." },
      { q: "Do parents need their own bank statement if the child is paying?", a: "It isn't always mandatory, but it helps a lot — it shows ties to Pakistan." },
      { q: "What is an FRC and where do I get it?", a: "A Family Registration Certificate from NADRA lists family members and proves relationships. It's issued at NADRA centres." },
    ],
    related: ["family-visit-visa-guide", "sponsorship-letter-for-visa"],
  },
  {
    slug: "business-visa", kind: "service", eyebrow: "Meetings, fairs & trade",
    title: "Business Visa from Pakistan — Invitation Letters & Trade Fairs | VisaConsultancy.pk",
    h1: "Business visas for Pakistani traders, exporters and professionals",
    description: "Short business visas from Pakistan for meetings, trade fairs and client visits: invitation letters, company documents, chamber letters and tax records.",
    lead: "Business visas are usually easier than tourist visas when the paperwork is right — because a foreign company is vouching for you. We make sure both companies' documents tell the same story.",
    sections: [
      { h: "What a business file needs", list: ["Invitation letter from the foreign company on letterhead, with dates and purpose", "Your company's registration (SECP / partnership deed / NTN)", "Chamber of Commerce membership letter", "Personal and company bank statements", "Tax returns for the last two years", "Trade-fair registration or meeting schedule"] },
      { h: "Trade fairs we see most", p: ["Canton Fair (China), Gulfood and GITEX (Dubai), Heimtextil and Ambiente (Germany), and textile fairs in Türkiye and Italy. Fair visas have deadlines — start six to eight weeks ahead."] },
    ],
    faqs: [
      { q: "Is a business visa different from a visit visa?", a: "For Schengen, the UK and many others it's the same short-stay visa with a different purpose and supporting documents. China and Russia have separate business categories." },
      { q: "Can a freelancer apply for a business visa?", a: "Only if a foreign client invites you for meetings. Otherwise apply as a tourist and show freelance income with contracts and payment records." },
    ],
    related: ["business-visa-invitation-letter", "visa-for-freelancers-pakistan"],
  },
);

HUBS.push({
  slug: "oceania-visa-from-pakistan", kind: "hub", eyebrow: "Australia · New Zealand · Pacific islands",
  title: "Australia, New Zealand & Pacific Visa from Pakistan (2026) | VisaConsultancy.pk",
  h1: "Australia, New Zealand and Pacific island visas from Pakistan",
  description: "Australia subclass 600, New Zealand visitor visas and Pacific islands (Fiji, Vanuatu, Samoa, Palau, Micronesia) for Pakistani passport holders: fees, routes and tips.",
  lead: "Oceania splits into two very different groups: Australia and New Zealand, which run strict online visitor visas, and the Pacific islands, several of which let Pakistanis in on arrival — if you can find a legal route there.",
  sections: [
    { h: "Australia and New Zealand", p: ["Both are applied for online with biometrics or medicals for some applicants. They look hard at funds, employment and previous travel. A first-time traveller with no history is a weak case; build a record in Asia or the Gulf first."] },
    { h: "The Pacific islands", p: ["Micronesia, Palau, Tuvalu and Vanuatu are among the friendliest entry rules for a Pakistani passport, but most flights connect through Australia, Fiji or US territory (Guam, Hawaii). Check the transit visa for your connection before you count on visa-free entry."] },
  ],
  faqs: [],
  countries: COUNTRIES.filter((c) => c.region === "oceania"),
});

GUIDES.push(
  g({
    slug: "malaysia-digital-arrival-card-mdac", eyebrow: "Guide · Arrival cards",
    title: "Malaysia Digital Arrival Card (MDAC) for Pakistanis — Step by Step",
    h1: "Malaysia Digital Arrival Card (MDAC): how Pakistani travellers fill it in",
    description: "The MDAC is mandatory and free. When to submit it, what it asks, and the mistakes that cause delays at Kuala Lumpur airport for Pakistani passport holders.",
    lead: "Your Malaysia eVisa lets you board — the MDAC is a separate online arrival declaration that immigration expects you to have filed before landing. It's free and takes ten minutes.",
    sections: [
      { h: "The rules", list: ["Submit within 3 days before you arrive in Malaysia", "It's free — only use the official Immigration Department of Malaysia website", "Every traveller needs one, including children", "Your eVisa number and passport details must match exactly"] },
      { h: "Step by step", steps: [{ t: "Open the official MDAC page", d: "On the Immigration Department of Malaysia's site (imigresen-online.imi.gov.my)." }, { t: "Enter passport details", d: "Exactly as on the passport's bio page, including middle names." }, { t: "Trip details", d: "Arrival date, flight number, hotel address and length of stay." }, { t: "Confirm by email", d: "Keep the confirmation PDF on your phone; a printout is a good backup." }] },
      { h: "Common mistakes", p: ["Using a third-party site that charges a fee, submitting more than three days early (the system won't accept it), and typing the wrong passport number. If you make a mistake, submit a fresh MDAC with the correct details."] },
    ],
    faqs: [
      { q: "Is the MDAC the same as the Malaysia eVisa?", a: "No. The eVisa is your permission to enter; the MDAC is an arrival declaration. You need both." },
      { q: "How much does the MDAC cost?", a: "Nothing. Any site asking for payment isn't the official one." },
      { q: "Do I need an MDAC if I'm only transiting KLIA?", a: "If you don't pass through immigration, generally no. If you leave the airport, yes." },
    ],
    bank: ["airport", "travel"], countries: C("malaysia"),
    related: ["malaysia-visit-visa-from-pakistan", "first-time-travel-abroad-from-pakistan"],
  }),
  g({
    slug: "thailand-digital-arrival-card-tdac", eyebrow: "Guide · Arrival cards",
    title: "Thailand Digital Arrival Card (TDAC) for Pakistanis — 2026 Guide",
    h1: "Thailand Digital Arrival Card (TDAC): what Pakistani visitors must file",
    description: "Thailand replaced the paper TM6 with the online TDAC. Who needs it, when to submit, and how it fits with your Thailand e-Visa as a Pakistani passport holder.",
    lead: "Thailand moved its arrival card online in 2025. Pakistani travellers still need a Thai e-Visa first; the TDAC is the free arrival form you complete in the three days before landing.",
    sections: [
      { h: "Key facts", list: ["Replaced the paper TM6 card from 1 May 2025", "Submit within 3 days before arrival", "Free on the official Thai immigration website (tdac.immigration.go.th)", "One per traveller; family members can be added in one session"] },
      { h: "What to have ready", list: ["Passport and e-Visa details", "Flight number and arrival date", "Address of your first hotel in Thailand", "Health declaration answers (countries visited recently)"] },
    ],
    faqs: [
      { q: "Does the TDAC replace the Thailand visa?", a: "No. Pakistani passport holders still need a Thai e-Visa. The TDAC is only the arrival card." },
      { q: "What happens if I forget the TDAC?", a: "Airlines may ask for it at check-in, and immigration can send you to fill it in at the airport, which adds a long wait." },
    ],
    bank: ["airport", "travel"], countries: C("thailand"),
    related: ["thailand-visit-visa-from-pakistan"],
  }),
  g({
    slug: "singapore-arrival-card-sgac", eyebrow: "Guide · Arrival cards",
    title: "SG Arrival Card for Pakistanis — Singapore Arrival Card Guide (2026)",
    h1: "SG Arrival Card: Singapore's online arrival form for Pakistani visitors",
    description: "Singapore requires the SG Arrival Card from every visitor within 3 days of arrival. How Pakistani travellers submit it alongside their Singapore e-visa.",
    lead: "Singapore visas for Pakistanis are filed by an authorised agent or local contact. Once you have it, there's one more step: the free SG Arrival Card, filed online in the three days before you land.",
    sections: [
      { h: "Rules", list: ["Submit within 3 days before arrival (including the day of arrival)", "Free on the ICA website or the MyICA mobile app", "Includes a health declaration", "Arriving by bus from Malaysia? You still need it"] },
      { h: "Combining Singapore with Malaysia", p: ["A common Pakistani itinerary is Kuala Lumpur → Singapore by bus or a one-hour flight. That means two arrival forms: the MDAC for Malaysia and the SG Arrival Card for Singapore, each filed within its own 3-day window."] },
    ],
    faqs: [
      { q: "Can I apply for the Singapore visa myself?", a: "Not as an individual Pakistani applicant — it goes through an authorised visa agent or a local sponsor. The arrival card you do yourself." },
      { q: "Is the SG Arrival Card free?", a: "Yes, on the official ICA channels." },
    ],
    bank: ["airport", "travel"], countries: C("singapore", "malaysia"),
    related: ["singapore-visit-visa-from-pakistan", "malaysia-digital-arrival-card-mdac"],
  }),
  g({
    slug: "maldives-imuga-traveller-declaration", eyebrow: "Guide · Arrival cards",
    title: "Maldives IMUGA Traveller Declaration for Pakistanis — Guide",
    h1: "Maldives IMUGA traveller declaration: the one form you need",
    description: "Pakistanis get a free 30-day visa on arrival in the Maldives, but must file the IMUGA traveller declaration within 96 hours before arrival. Here's how.",
    lead: "The Maldives is one of the easiest trips for a Pakistani passport: the visa is free on arrival. The only paperwork is the online IMUGA traveller declaration, due in the 96 hours before you fly in.",
    sections: [
      { h: "What you need", list: ["Passport valid 6+ months", "Confirmed resort or guesthouse booking — immigration checks it", "Return ticket", "IMUGA traveller declaration, filed within 96 hours of arrival (imuga.immigration.gov.mv)"] },
      { h: "Budget reality", p: ["The visa is free; the islands are not. Resort transfers by seaplane can cost more than your flight from Pakistan. Local-island guesthouses are a much cheaper way to see the Maldives."] },
    ],
    faqs: [
      { q: "Do Pakistanis need a visa for the Maldives?", a: "No advance visa — a free 30-day visa is issued on arrival with a confirmed booking, return ticket and funds." },
      { q: "When should I file IMUGA?", a: "Within 96 hours before arrival. Families can add each member." },
    ],
    bank: ["airport", "travel"], countries: C("maldives"),
    related: ["maldives-visit-visa-from-pakistan", "honeymoon-destinations-from-pakistan"],
  }),
  g({
    slug: "schengen-90-180-rule-explained", eyebrow: "Guide · Schengen",
    title: "Schengen 90/180 Rule Explained for Pakistanis (with Calculator)",
    h1: "The Schengen 90/180-day rule, explained with examples",
    description: "How the Schengen 90 days in any 180-day period rule works for Pakistani visa holders, with worked examples and a free calculator to count your remaining days.",
    lead: "A Schengen visa doesn't just have start and end dates. Inside those dates you can spend at most 90 days in any rolling 180-day window — and overstaying by even one day goes on your record.",
    sections: [
      { h: "How the window works", p: ["On any day you're in the Schengen area, look back 180 days (including today). Count every day you were inside, counting the entry and exit days as full days. That total must never exceed 90."] },
      { h: "Worked example", table: { head: ["Trip", "Dates", "Days counted"], rows: [["Trip 1", "1 – 30 March", "30"], ["Trip 2", "1 – 40 days from 15 May", "40"], ["Total in window", "", "70 — you have 20 days left until days start dropping out of the window"]] } },
      { h: "Common traps", list: ["The visa's validity dates are not your allowed days — the 'duration of stay' box is", "Entry and exit days both count", "Days in the UK, Ireland, Cyprus and non-Schengen Balkan states don't count", "Overstays are recorded in the EU Entry/Exit System"] },
    ],
    faqs: [
      { q: "Does a multiple-entry visa let me stay longer than 90 days?", a: "No. It lets you enter several times, but the 90/180 limit still applies across all trips." },
      { q: "Is there a calculator?", a: "Yes — our free Schengen 90/180 calculator counts your used and remaining days." },
    ],
    bank: ["documents", "money"], countries: C("germany", "france", "italy", "spain"),
    related: ["schengen-visa-from-pakistan", "schengen-visa-insurance-guide"],
  }),
  g({
    slug: "us-visa-ds-160-guide-pakistan", eyebrow: "Guide · USA",
    title: "DS-160 Form Guide for Pakistanis — US Visit Visa (B1/B2) 2026",
    h1: "The DS-160 form for Pakistani applicants: section by section",
    description: "How Pakistanis fill the DS-160 for a US B1/B2 visit visa: photo, travel history, family and work sections, common mistakes, the MRV fee and the interview.",
    lead: "The DS-160 is the US visa application form, and the consular officer reads it before your interview. Every answer you give at the window is checked against it.",
    sections: [
      { h: "Before you start", list: ["Passport valid 6+ months beyond your stay", "A digital photo: 600×600 px, white background, taken within 6 months, no glasses", "Five years of travel history and any previous US visas", "Employer details, salary and start date", "Your spouse's and parents' full names and dates of birth"] },
      { h: "Sections where Pakistanis make mistakes", list: ["Travel history: list every country visited, matching the stamps", "Previous refusals: always declare them — hiding one is far worse than the refusal itself", "Social media: list the handles you have used in the past five years", "Address and phone: use the ones you'll actually answer"] },
      { h: "After you submit", steps: [{ t: "Save the confirmation page", d: "The barcode page is needed for the appointment." }, { t: "Pay the MRV fee", d: "USD 185 for B1/B2, through the official US visa appointment system for Pakistan." }, { t: "Book the interview", d: "At the US Embassy in Islamabad or the Consulate in Karachi." }, { t: "Prepare", d: "Short, honest answers. We run mock interviews before the real one." }] },
    ],
    faqs: [
      { q: "Can I edit the DS-160 after submitting?", a: "No — you fill in a new one and use the new confirmation number for the appointment." },
      { q: "What is a 214(b) refusal?", a: "The officer wasn't convinced you'll return to Pakistan. It's about ties and consistency, not one missing document." },
    ],
    bank: ["refusals", "documents"], countries: C("united-states"),
    related: ["united-states-visit-visa-from-pakistan", "visa-interview-tips"],
  }),
  g({
    slug: "uk-visit-visa-checklist-pakistan", eyebrow: "Guide · United Kingdom",
    title: "UK Visit Visa Checklist for Pakistanis — Standard Visitor 2026",
    h1: "UK Standard Visitor visa: the checklist Pakistani applicants actually need",
    description: "UK visit visa from Pakistan: online application, biometrics at the visa centre, finances, employment and ties evidence, and how the decision is made.",
    lead: "UK decisions are made on paper, without an interview, so everything the caseworker needs must be in your upload — clearly labelled, in English, and consistent with the form.",
    sections: [
      { h: "Core documents", list: ["Passport and previous passports", "6 months' bank statements and a bank letter", "Employment letter with salary, leave approval and start date — or business registration and tax returns", "Evidence of ties: property, family, ongoing studies or business", "Invitation letter and host's status documents if visiting family", "Itinerary and bookings (reservations are fine — don't buy tickets yet)"] },
      { h: "How it works", steps: [{ t: "Apply online", d: "On GOV.UK, in your own name and email." }, { t: "Pay", d: "The visa fee (see our UK page for the current amount) plus any optional priority service." }, { t: "Biometrics", d: "At the UK visa application centre in Islamabad, Lahore, Karachi or Mirpur." }, { t: "Decision", d: "Usually around three weeks; your passport is returned with the vignette or a decision letter." }] },
      { h: "Translations", p: ["Every document not in English or Welsh must have a certified translation that includes the translator's confirmation, date and contact details."] },
    ],
    faqs: [
      { q: "Is there an interview for a UK visit visa?", a: "Rarely. Most decisions are made on the documents alone, which is why the file has to speak for itself." },
      { q: "Do I need to show a minimum balance?", a: "No fixed minimum. The caseworker checks that the trip is affordable without unexplained money." },
    ],
    bank: ["documents", "money"], countries: C("united-kingdom"),
    related: ["united-kingdom-visit-visa-from-pakistan", "bank-statement-for-visa-pakistan"],
  }),
  g({
    slug: "canada-visitor-visa-biometrics-pakistan", eyebrow: "Guide · Canada",
    title: "Canada Visitor Visa from Pakistan — Biometrics & Documents (2026)",
    h1: "Canada visitor visa from Pakistan: online application and biometrics",
    description: "Canada TRV for Pakistanis: IRCC online application, CAD 100 fee plus CAD 85 biometrics, VFS centres in Islamabad, Lahore and Karachi, and processing times.",
    lead: "Canada's visitor visa is applied for online with IRCC. The two things Pakistani applicants underestimate are the biometrics step and how long processing can take.",
    sections: [
      { h: "Steps", steps: [{ t: "IRCC account", d: "Apply online through the official Government of Canada portal." }, { t: "Pay fees", d: "CAD 100 visa fee plus CAD 85 biometrics (family cap applies)." }, { t: "Biometrics", d: "Within 30 days of the instruction letter, at a visa centre in Islamabad, Lahore or Karachi." }, { t: "Wait", d: "Processing times vary widely — check IRCC's current estimate before booking anything." }] },
      { h: "What strengthens a Canadian file", list: ["Previous travel to the US, UK, Schengen or Australia", "Stable employment and long-standing savings", "Clear, specific purpose and dates", "Family and property ties in Pakistan"] },
    ],
    faqs: [
      { q: "Do I give biometrics every time?", a: "Biometrics are generally valid for 10 years, so repeat applicants within that time often don't need to give them again." },
      { q: "Can I apply on paper?", a: "Online is the standard route for most applicants." },
    ],
    bank: ["documents", "money"], countries: C("canada"),
    related: ["canada-visit-visa-from-pakistan", "travel-history-for-visa"],
  }),
  g({
    slug: "azerbaijan-asan-evisa-guide", eyebrow: "Guide · Azerbaijan",
    title: "Azerbaijan ASAN e-Visa for Pakistanis — Fee, Time & Steps",
    h1: "Azerbaijan ASAN e-Visa: the fastest visa a Pakistani can get",
    description: "Azerbaijan's ASAN e-Visa for Pakistani passport holders: official portal, fee, standard and urgent processing, and what to carry to Baku.",
    lead: "Azerbaijan is one of the most popular first trips abroad for Pakistanis because the e-Visa is simple and quick. The only real risk is applying on a look-alike site.",
    sections: [
      { h: "How to apply", steps: [{ t: "Official portal only", d: "evisa.gov.az — the government ASAN portal." }, { t: "Fill the form", d: "Passport details, dates and the address you'll stay at in Azerbaijan." }, { t: "Pay by card", d: "Standard or urgent processing." }, { t: "Download", d: "The e-Visa arrives by email; print it." }] },
      { h: "Things to know", list: ["Stays over 15 days need registration with the migration service", "Carry the printed e-Visa and hotel booking", "Baku pairs well with Georgia — but check Georgia's rules separately"] },
    ],
    faqs: [
      { q: "How long does the Azerbaijan e-Visa take?", a: "Standard processing is a few working days; urgent is faster for a higher fee. See our Azerbaijan page for current fees." },
      { q: "Can I extend the e-Visa in Baku?", a: "Extensions are limited — apply for the stay you actually need." },
    ],
    bank: ["travel", "airport"], countries: C("azerbaijan", "georgia"),
    related: ["azerbaijan-visit-visa-from-pakistan", "e-visa-countries-for-pakistani"],
  }),
  g({
    slug: "flight-reservation-for-visa", eyebrow: "Guide · Bookings",
    title: "Flight Reservation for Visa — What Embassies Accept",
    h1: "Flight reservations for visa applications: what embassies accept",
    description: "Why embassies ask for a flight reservation instead of a paid ticket, what makes a reservation verifiable, and how to keep it valid until your visa decision.",
    lead: "Most embassies tell you not to buy a ticket before the visa is granted. What they want instead is a real, checkable reservation — not an edited PDF.",
    sections: [
      { h: "What makes a reservation verifiable", list: ["A real airline PNR (booking reference) that can be looked up", "Your name exactly as in the passport", "Dates that match your form and itinerary", "Held long enough to cover the decision period, or re-issued"] },
      { h: "Why fakes are dangerous", p: ["Consulates do check bookings. An invented PNR or edited ticket is treated as a false document — which can lead to a refusal and, in Schengen and UK cases, a record that affects future applications."] },
    ],
    faqs: [
      { q: "Do I need to buy a ticket before the visa?", a: "Usually not. Most embassies accept a genuine reservation and advise against buying a ticket before the decision." },
      { q: "How long does a reservation stay valid?", a: "It depends on the airline's ticketing time limit. We re-issue it if processing takes longer." },
    ],
    bank: ["travel", "documents"], countries: C("germany", "united-kingdom"),
    related: ["flight-hotel-reservation-for-visa", "how-to-avoid-visa-scams-pakistan"],
  }),
);

GUIDES.push(...EU_GUIDES);
export const ARTICLES: Article[] = [...HUBS, ...SERVICES, ...GUIDES, ...CITIES];

// ── FAQ refill: keep each page's own questions, then top up from the bank
//    using topics that match the page subject, rotated per page so no two
//    pages carry the same block of generic answers.
const BANK_QS = new Set(Object.values(FAQ_BANK).flat().map((x) => x.q));
const TOPIC_RULES: [RegExp, string[]][] = [
  [/bank|freelanc|sponsor/, ["money", "documents"]],
  [/reject|refus|scam|best-visa/, ["refusals", "agency"]],
  [/interview/, ["refusals", "airport"]],
  [/cover-letter|noc|business/, ["business", "documents"]],
  [/polio|first-time|insurance/, ["airport", "travel"]],
  [/photo|attestation/, ["documents", "family"]],
  [/family|honeymoon/, ["family", "documents"]],
  [/status|vfs|appointment/, ["documents", "refusals"]],
  [/umrah|air-|hotel|reservation|tour/, ["travel", "airport"]],
  [/consultant-in/, ["agency", "airport"]],
  [/schengen|europe/, ["documents", "money"]],
  [/gulf|middle-east/, ["airport", "family"]],
];
for (const a of ARTICLES) {
  const own = a.faqs.filter((f) => !BANK_QS.has(f.q));
  const topics = TOPIC_RULES.find(([re]) => re.test(a.slug))?.[1] ?? ["general", "travel"];
  const target = Math.max(20, Math.min(26, own.length + 12));
  a.faqs = [...own, ...pickBank(topics, target - own.length, a.slug)];
}
export const articleBySlug = (s: string) => ARTICLES.find((a) => a.slug === s);
export { HUBS, SERVICES, GUIDES, CITIES };
