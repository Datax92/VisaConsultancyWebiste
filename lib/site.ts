// ─────────────────────────────────────────────────────────────
// SITE CONFIG — every business detail lives here. Edit once, all
// 150+ pages update. Values marked REVIEW must be confirmed before launch.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: "Visa Consultancy",
  shortName: "VisaConsultancy.pk",
  // Domain confirmed by the owner (used for canonicals + sitemap)
  url: "https://www.visaconsultancy.pk",
  tagline: "Visit visas for Pakistani passport holders — clear fees, honest advice, one team.",
  phone: "(051) 2120701",
  phoneHref: "tel:+92512120701",
  mobile: "+92 333 5542877",
  whatsapp: "+92 334 5500277",
  whatsappHref: "https://wa.me/923345500277",
  mobileHref: "tel:+923335542877",
  email: "info@visaconsultancy.pk",
  address: {
    building: "Aaly Plaza",
    street: "Office # 3, Aaly Plaza, Fazal-e-Haq Road, Block E, G-6/2 Blue Area",
    city: "Islamabad",
    region: "Islamabad Capital Territory",
    postal: "44000",
    country: "PK",
  },
  geo: { lat: 33.7135, lng: 73.0673 },
  hours: "Mon – Sat · 10:00 AM – 7:00 PM",
  /** Official Google Business Profile (listed on Google as O.S Travel & Tours). */
  gbp: {
    name: "O.S Travel & Tours",
    url: "https://share.google/Uqf1RvtAPcqVv3zAN",
    /** Google Place ID: paste it here (find it at developers.google.com/maps/documentation/places/web-service/place-id) to enable live reviews. */
    placeId: "",
  },
  // "Last checked" date shown next to every official fee
  feesCheckedOn: "December 2026",
  socials: {
    facebook: "https://www.facebook.com/ostravels/",
    instagram: "https://www.instagram.com/osconsultants.pk/",
    youtube: "https://www.youtube.com/@obrehman84",
  },
};

// Our other websites — linked from every page footer and the /our-websites page.
// REVIEW: confirm each domain is live and spelled correctly.
/** O.S Travels & Tours (sister company) is an authorised visa drop box for these embassies. Confirmed by the owner, Dec 2026.
 *  Thailand: listed as "O.S. Travel and Tours" on the Royal Thai Embassy Islamabad's list of visa processing
 *  companies (12 Oct 2023 – 11 Oct 2025). REVIEW: update `proof` when the embassy publishes a newer list. */
export const DROPBOX = {
  company: "O.S Travels & Tours",
  url: "https://www.ostravel.pk/",
  countries: ["malaysia", "thailand", "indonesia", "vietnam", "singapore"],
  names: { malaysia: "Malaysia", thailand: "Thailand", indonesia: "Indonesia", vietnam: "Vietnam", singapore: "Singapore" } as Record<string, string>,
  /** Official pages that list the company, shown as a "verify" link on that country's page. */
  proof: {
    thailand: { label: "Royal Thai Embassy, Islamabad", url: "https://islamabad.thaiembassy.org/en/page/96399-authorized-visa-drop-box-agents?menu=5d7615e015e39c4934002f92" },
  } as Record<string, { label: string; url: string }>,
};
export const isDropbox = (slug: string) => DROPBOX.countries.includes(slug);
/** "Malaysia, Thailand, Indonesia, Vietnam and Singapore" */
export const dropboxList = (and = "and") => {
  const n = DROPBOX.countries.map((c) => DROPBOX.names[c] ?? c);
  return n.length > 1 ? `${n.slice(0, -1).join(", ")} ${and} ${n[n.length - 1]}` : n.join("");
};

export const NETWORK = [
  {
    name: "OS Consultants",
    url: "https://osconsultants.pk",
    label: "osconsultants.pk",
    blurb: "Our flagship consultancy — visas, appointments, profile assessment and immigration advice.",
  },
  {
    name: "OS Travels",
    url: "https://ostravels.com",
    label: "ostravels.com",
    blurb: "Air tickets, hotel bookings and holiday packages for travellers worldwide.",
  },
  {
    name: "OS Travel Pakistan",
    url: "https://www.ostravel.pk/",
    label: "ostravel.pk",
    blurb: "Domestic and international ticketing, Umrah packages and tours for Pakistan.",
  },
  {
    name: "Book My Flight",
    url: "https://bookmyflight.pk/",
    label: "bookmyflight.pk",
    blurb: "Search and book domestic and international flights online.",
  },
];

// ─────────────────────────────────────────────────────────────
// SERVICE PACKAGES — OUR fee, on top of the official embassy fee.
// REVIEW: these are suggested starting prices. Set your real prices here.
// Tier is assigned per country in lib/countries.ts.
// ─────────────────────────────────────────────────────────────
export type Tier = "A" | "B" | "C" | "D";

export const PACKAGES: Record<
  Tier,
  { label: string; basic: number; standard: number; premium: number; note: string }
> = {
  // Online visas / visa on arrival — mostly paperwork
  A: { label: "eVisa & arrival-visa countries", basic: 4500, standard: 8500, premium: 15000, note: "Online applications and arrival-visa preparation" },
  // Embassy visas with simple files (Asia, Gulf sponsor visas, Central Asia)
  B: { label: "Embassy visas — standard file", basic: 12000, standard: 22000, premium: 38000, note: "Sticker visas with a standard document file" },
  // Schengen, UK, Ireland, Japan, Korea etc. — full file + appointment
  C: { label: "Schengen, UK & premium embassy visas", basic: 25000, standard: 45000, premium: 75000, note: "Full file, appointment, cover letter and interview prep" },
  // USA, Canada, Australia, New Zealand — longest, most document-heavy
  D: { label: "USA, Canada, Australia & New Zealand", basic: 30000, standard: 55000, premium: 95000, note: "Document-heavy files with biometrics or interview" },
};

export const PACKAGE_FEATURES = {
  basic: [
    "Document checklist made for your profile",
    "Application form filled & reviewed",
    "Fee payment & submission guidance",
    "WhatsApp support until decision",
  ],
  standard: [
    "Everything in Basic",
    "Cover letter & itinerary reviewed",
    "Genuine, verifiable flight & hotel reservations",
    "Appointment booking (where required)",
    "File audit by a senior consultant",
  ],
  premium: [
    "Everything in Standard",
    "Mock interview / biometrics briefing",
    "Travel insurance arranged",
    "Confirmed tickets & hotels at our rates",
    "Free re-file advice if refused",
    "Priority handling & doorstep pickup (Islamabad/Rawalpindi)",
  ],
};

export const fmtPKR = (n: number) => "PKR " + n.toLocaleString("en-PK");
