// One price per country, no Basic / Standard / Premium packages.
// Source: the O.S Travels & Tours price list (ostravels.com/visa/ and
// /schengen-visa-file-processing/, "Current prices (December 2026)") and the
// owner's December 2026 rate sheet (documents, processing times, options).
// Malaysia, Thailand and Vietnam: ostravels.com lists our 8,000 service fee;
// the prices here are the owner's all-in totals (service fee + embassy fee).
// Countries not on the list keep their band's starting service fee from PACKAGES.
// REVIEW: re-check against ostravels.com whenever its price list changes.
import { type Country } from "./countries";
import { PACKAGES, fmtPKR } from "./site";

export type PriceOption = { name: string; pkr?: number; usd?: number; note?: string };
export type PriceDetail = {
  docs?: string[];
  business?: string[];
  job?: string[];
  processing?: string;
  validity?: string;
  stay?: string;
  notes?: string[];
};
export type Price = {
  pkr: number;
  from: boolean;
  /**
   * all-in: embassy / visa fee and our processing fee are both in the price.
   * file: our visa file processing; the embassy or visa-centre fee is paid separately.
   * service: country not on our price list; our starting service fee, embassy fee extra.
   */
  kind: "all-in" | "file" | "service";
  options?: PriceOption[];
  detail?: PriceDetail;
};

const PASSPORT_SCAN = ["Passport scan (PDF)", "CNIC scan (PDF)", "Photo, white background (PDF)"];
const BANK_FILE = [
  "Passport (current and old passports)",
  "CNIC",
  "Photo with white background",
  "6-month bank statement with maintenance letter",
  "Family Registration Certificate (FRC)",
  "Marriage Registration Certificate (MRC), if married",
];
const BUSINESS = ["NTN", "Chamber of commerce certificate"];
const JOB = ["Last 3 months' salary slips", "NOC letter from your employer"];

const allIn = (pkr: number, extra: Partial<Price> = {}): Price => ({ pkr, from: false, kind: "all-in", ...extra });
const file = (pkr: number, from = false): Price => ({ pkr, from, kind: "file" });

const PRICES: Record<string, Price> = {
  // ── Visa services: all-in (embassy fee + our processing fee) ──
  malaysia: allIn(13000, {
    options: [
      { name: "eVisa, normal (15–30 working days)", pkr: 13000 },
      { name: "eVisa for a minor (under 18)", pkr: 25000 },
      { name: "eVisa for a woman travelling alone", pkr: 23000 },
      { name: "eVisa, urgent (2 working days)", note: "Price on WhatsApp" },
    ],
    detail: {
      docs: ["Passport scan (PDF); for urgent, 1st and 2nd page", "CNIC scan (PDF)", "Photo (PDF)"],
      processing: "15–30 working days (urgent: 2 working days)", validity: "6 months", stay: "1 month",
    },
  }),
  thailand: allIn(18000, {
    detail: {
      docs: [...BANK_FILE, "Confirmed return ticket"], business: BUSINESS, job: JOB,
      processing: "15 working days", validity: "3 months, single entry", stay: "1 month",
    },
  }),
  vietnam: allIn(15000, {
    options: [
      { name: "eVisa (7–10 days)", pkr: 15000 },
      { name: "Sticker visa (Vietnam approval needed first)", usd: 95 },
    ],
    detail: { docs: PASSPORT_SCAN, processing: "7–10 days" },
  }),
  nepal: allIn(15000, {
    options: [
      { name: "First visit, 15 or 30 days", pkr: 15000 },
      { name: "First visit, 90 days", pkr: 65000 },
      { name: "Second visit, 15 days", pkr: 18000 },
      { name: "Second visit, 30 days", pkr: 29000 },
    ],
    detail: { docs: ["Passport (current and old passports)", "CNIC (PDF)", "Photo (PDF)"], processing: "2 working days" },
  }),
  singapore: allIn(18000, {
    from: true,
    options: [
      { name: "Through the Singapore consulate", pkr: 18000 },
      { name: "Direct eVisa", pkr: 22000 },
    ],
    detail: {
      docs: ["Passport (current and old passports)", "CNIC", "Photo with white background", "6-month bank statement with maintenance letter, closing balance PKR 1.8 million", "Phone number and email address"],
      business: ["NTN", "Chamber of commerce certificate", "Company letterhead (signed and stamped)"], job: JOB,
      validity: "2 months", stay: "1 month",
    },
  }),
  indonesia: allIn(28000, {
    from: true,
    options: [
      { name: "eVisa (7–8 working days, 60-day stay)", pkr: 28000 },
      { name: "Sticker visa (8–10 days, 1-month stay)", pkr: 30000 },
    ],
    detail: {
      docs: ["eVisa: passport, CNIC and photo (white background) as PDF",
        "Sticker visa: passport, CNIC, 4 photos with white background, 6-month bank statement with maintenance letter, FRC and MRC",
        "Sticker visa: police clearance certificate if you have never travelled", "Sticker visa: COVID-19 certificate with booster dose"],
      business: ["NTN", "Chamber of commerce certificate", "3 company letterheads"], job: JOB,
      processing: "eVisa 7–8 working days; sticker 8–10 days", validity: "3 months",
    },
  }),
  "sri-lanka": allIn(12000, {
    options: [{ name: "eVisa", pkr: 12000 }, { name: "Transit visa", pkr: 5000 }],
    detail: { docs: PASSPORT_SCAN, processing: "7–10 days", validity: "3 months", stay: "1 month" },
  }),
  cambodia: allIn(22000, { detail: { docs: PASSPORT_SCAN, processing: "7–10 days", validity: "3 months", stay: "1 month" } }),
  azerbaijan: allIn(15000, {
    options: [{ name: "eVisa (3 working days)", pkr: 15000 }, { name: "Urgent eVisa (4 hours)", pkr: 30000 }],
    detail: { docs: ["Passport scan"], processing: "3 working days (urgent: 4 hours)" },
  }),
  tajikistan: allIn(50000, {
    options: [
      { name: "30 days, single entry", pkr: 50000 },
      { name: "30 days, multiple entry", usd: 180 },
      { name: "3 months, single entry", usd: 230 },
      { name: "3 months, multiple entry", usd: 280 },
    ],
    detail: { docs: ["Original passport", "CNIC colour copy", "4 photos, 35×45 mm, white background", "Confirmed (issued) ticket"], processing: "6 working days" },
  }),
  uzbekistan: allIn(45000, {
    options: [
      { name: "Tourist visa, 1 month", pkr: 45000 },
      { name: "Business visa, 1 month", pkr: 90000 },
      { name: "Business visa, 3 months", pkr: 145000 },
    ],
    detail: {
      docs: ["Passport (current and old passports)", "CNIC", "4 photos with white background", "6-month bank statement with maintenance letter", "FRC"],
      business: ["NTN", "Chamber of commerce certificate", "Tax returns"], job: JOB, processing: "15–18 working days",
    },
  }),
  egypt: allIn(40000, {
    detail: {
      docs: ["Passport", "CNIC", "4 photos, 2×2 in, white background", "6-month bank statement with maintenance letter (closing balance PKR 1 million)", "FRC"],
      business: ["NTN and tax returns", "Chamber of commerce certificate", "4 business letterheads (signed and stamped)"],
      job: ["Last 3 months' salary slips", "Job confirmation letter", "4 company letterheads (signed and stamped)", "Company NTN, tax returns and chamber certificate"],
      processing: "6–7 weeks",
    },
  }),
  "hong-kong": allIn(35000, { detail: { docs: BANK_FILE, business: BUSINESS, job: JOB, processing: "6–7 weeks" } }),
  "south-korea": allIn(25000, { detail: { docs: BANK_FILE, business: BUSINESS, job: JOB } }),
  kenya: allIn(25000, { detail: { docs: PASSPORT_SCAN, processing: "15 working days" } }),
  bahrain: allIn(28000, {
    from: true,
    options: [{ name: "14 days", pkr: 28000 }, { name: "1 month", pkr: 40000 }, { name: "1 year", pkr: 65000 }],
    detail: { docs: PASSPORT_SCAN },
  }),
  philippines: allIn(25000, { from: true, options: [{ name: "Visa file (embassy)", pkr: 25000 }, { name: "eVisa", pkr: 40000 }] }),
  kazakhstan: allIn(25000),
  china: allIn(25000),
  japan: allIn(15000, { from: true }),
  "south-africa": allIn(25000, { from: true }),
  morocco: allIn(20000, { from: true }),
  zambia: allIn(25000),
  zimbabwe: allIn(25000),
  mozambique: allIn(25000),
  uganda: allIn(30000),
  ethiopia: allIn(30000),
  tanzania: allIn(30000),
  bangladesh: allIn(60000),
  ireland: allIn(130000, { detail: { notes: ["Covers the visa file, appointment and visa fee."] } }),

  // ── Visa file processing: embassy / visa-centre fee paid separately ──
  turkey: file(15000),
  "united-states": file(35000, true),
  "united-kingdom": file(75000),
  canada: file(50000),
  australia: file(50000),
  "new-zealand": file(45000),
};
for (const s of ["france", "spain", "belgium", "netherlands", "poland", "germany", "italy", "hungary", "greece", "czech-republic",
  "switzerland", "portugal", "denmark", "sweden", "norway", "austria", "finland", "iceland", "estonia", "latvia", "lithuania",
  "slovakia", "slovenia", "luxembourg", "malta", "croatia", "bulgaria", "romania", "liechtenstein"]) PRICES[s] = file(40000, true);

/** The one price for a country: our price list where listed, otherwise the band's starting service fee. */
export function priceFor(c: Pick<Country, "slug" | "tier">): Price {
  return PRICES[c.slug] ?? { pkr: PACKAGES[c.tier].from, from: true, kind: "service" };
}

/** "PKR 18,000" or "From PKR 40,000". */
export const priceText = (p: Price) => `${p.from ? "From " : ""}${fmtPKR(p.pkr)}`;

/** Short label for the price. */
export const priceKind = (p: Price) =>
  p.kind === "all-in" ? "All-inclusive price" : p.kind === "file" ? "Visa file processing" : "Our service fee";

/** One line under a price. */
export const priceNote = (p: Price) =>
  p.kind === "all-in" ? "Embassy fee + our processing fee included"
    : p.kind === "file" ? "Embassy / visa-centre fee paid separately"
      : "Embassy fee extra · exact quote on WhatsApp";

/** True when the official fee is already inside our price. */
export const includesOfficial = (p: Price) => p.kind === "all-in";

/** What every price covers. */
export const INCLUDES: Record<Price["kind"], string[]> = {
  "all-in": [
    "Embassy / visa fee",
    "Our processing fee",
    "Document checklist made for your profile",
    "Application form filled and checked",
    "Submission through the embassy, drop box or online portal",
    "WhatsApp updates until the decision",
  ],
  file: [
    "Our file processing fee",
    "Free profile assessment",
    "Application form and cover letter",
    "Day-by-day itinerary",
    "Flight and hotel reservations",
    "Appointment booking",
    "Biometrics briefing and passport tracking",
  ],
  service: [
    "Our service fee",
    "Document checklist made for your profile",
    "Application form filled and checked",
    "Submission guidance",
    "WhatsApp updates until the decision",
  ],
};

/** Every country with a listed price, for the pricing page. */
export const LISTED = PRICES;
