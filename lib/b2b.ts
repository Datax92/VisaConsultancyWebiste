// B2B (travel agent) pages: one hub plus one page per city.
// Rates are never published here: agents get net rates privately after registration.
import type { QA } from "./faqs";
import { SITE, DROPBOX } from "./site";
import { COUNTRIES } from "./countries";

export const SINCE = 2008;
export const YEARS = new Date("2026-12-21").getFullYear() - SINCE;

export type Embassies = "consulates" | "some" | "none";
export type B2BCity = {
  slug: string; name: string; province: string;
  embassies: Embassies;
  travel: string;          // typical travel time to Islamabad
  courier: string;         // how passports usually reach us
  vfs?: string;            // visa centres that exist locally (only where we are sure)
  intro: string;           // unique opening, written per city
  note?: string;           // practical, city-specific logistics
  nearby: string[];        // towns the same agents usually serve
};

export const B2B_CITIES: B2BCity[] = [
  { slug: "lahore", name: "Lahore", province: "Punjab", embassies: "some", travel: "about 4–5 hours on the M-2 motorway", courier: "overnight courier, or a same-day motorway bus parcel", vfs: "UK visa applications (VFS Global) and a few other visa centres operate in Lahore",
    intro: "Lahore has more travel agencies than any other Punjab city and a handful of consulates and visa centres, but most embassies, and every MOFA attestation, are still in Islamabad. Lahore agents use us as their Islamabad desk for the files that cannot be lodged locally.", note: "Lahore clients can usually give UK biometrics locally, so many Lahore files only need us for the Islamabad-only embassies and for MOFA attestation. Motorway buses make same-day passport transfers practical.",
    nearby: ["Kasur", "Sheikhupura", "Okara", "Nankana Sahib"] },
  { slug: "karachi", name: "Karachi", province: "Sindh", embassies: "consulates", travel: "about 2 hours by air", courier: "overnight air courier", vfs: "Several consulates and visa centres, including UK and Schengen centres, operate in Karachi",
    intro: "Karachi agencies can lodge many files locally through its consulates and visa centres. They come to us for the embassies that only accept applications in Islamabad, for Islamabad-only appointments, and for our authorised drop box.", note: "Because Karachi has its own consulates, we often split the work: you lodge what Karachi accepts, and we take the Islamabad-only embassies and drop-box countries. Air courier keeps the round trip to a few days.",
    nearby: ["Hyderabad", "Thatta", "Hub"] },
  { slug: "rawalpindi", name: "Rawalpindi", province: "Punjab", embassies: "none", travel: "about 30 minutes by road", courier: "walk-in drop-off at our Blue Area office or a same-day rider",
    intro: "Rawalpindi agents are closest to us: most drop passports at our Blue Area office themselves and collect them the same week. We handle the embassy queues, follow-ups and collections so your staff stay at your counter.", note: "Being next door, Rawalpindi agents often bring urgent files in person in the morning and have them lodged the same day where the embassy allows. We also collect for you, so there is no second trip.",
    nearby: ["Taxila", "Wah Cantt", "Murree", "Gujar Khan"] },
  { slug: "peshawar", name: "Peshawar", province: "Khyber Pakhtunkhwa", embassies: "none", travel: "about 2–3 hours on the M-1 motorway", courier: "next-day courier or motorway bus parcel",
    intro: "Peshawar has a busy travel trade but no foreign embassies, so every sticker visa means a trip to Islamabad. Agents across Khyber Pakhtunkhwa send us the file instead and keep their clients at home.", note: "The M-1 makes Peshawar to Islamabad a short run, so turnaround is close to that of local agents. Clients who must give biometrics in person can usually do it in a single day trip.",
    nearby: ["Nowshera", "Charsadda", "Kohat"] },
  { slug: "quetta", name: "Quetta", province: "Balochistan", embassies: "none", travel: "about 1.5 hours by air", courier: "air courier, usually 1–2 days",
    intro: "For agents in Quetta and across Balochistan, Islamabad is a flight away and most embassies have no presence in the province. We submit, follow up and return passports so neither you nor your clients have to travel north.", note: "Flights between Quetta and Islamabad are limited, so we plan submissions around courier days. Where an embassy needs the applicant in person, we book the appointment and the client flies once.",
    nearby: ["Chaman", "Sibi", "Zhob", "Loralai"] },
  { slug: "gilgit", name: "Gilgit", province: "Gilgit-Baltistan", embassies: "none", travel: "a short flight when the weather allows, or a long day on the Karakoram Highway", courier: "courier over the Karakoram Highway, usually 2–3 days",
    intro: "Gilgit-Baltistan has no embassies or visa centres, and road or weather delays can turn a trip to Islamabad into days. Agents in Gilgit send us scanned files first, so passports travel only once the file is ready.", note: "Winter weather can cancel flights and slow the Karakoram Highway, so from November to March we plan extra days for passports in transit. Summer is the busiest season for Gilgit agents' own tourism work, which is when an Islamabad desk saves them the most time.",
    nearby: ["Hunza", "Nagar", "Ghizer", "Astore"] },
  { slug: "skardu", name: "Skardu", province: "Gilgit-Baltistan", embassies: "none", travel: "about an hour by air when flights operate, otherwise a long road journey", courier: "air or road courier, usually 2–4 days",
    intro: "Skardu agents serve Baltistan's travellers with no embassy nearer than Islamabad. We check every document on WhatsApp before the passport leaves Skardu, because a second trip is expensive.", note: "Skardu flights depend on the weather, and the road is long, so we treat every Skardu passport as a single trip: complete file first, then courier. We keep you updated until the passport is back in Baltistan.",
    nearby: ["Shigar", "Khaplu", "Kharmang"] },
  { slug: "multan", name: "Multan", province: "Punjab", embassies: "none", travel: "about 5–6 hours by motorway", courier: "overnight courier",
    intro: "South Punjab's agents in Multan have no embassies locally and a long drive to the capital. We act as their Islamabad office for sticker visas, attestations and drop-box files.", note: "Multan agents serve a wide area of South Punjab, often with family-visit and Umrah travellers. Overnight courier on the motorway means a Multan passport is usually in our office the next morning.",
    nearby: ["Khanewal", "Vehari", "Muzaffargarh", "Lodhran"] },
  { slug: "faisalabad", name: "Faisalabad", province: "Punjab", embassies: "none", travel: "about 3–4 hours by motorway", courier: "overnight courier or motorway bus parcel",
    intro: "Faisalabad's business community travels a lot for trade fairs and family visits. Its agents send business and visit visa files to us for Islamabad embassies, with invitation letters and company documents checked first.", note: "Faisalabad's textile trade sends many business travellers to fairs in Europe, China and the Gulf. We check company letters, invitation letters and trade-fair registrations so business files are complete before submission.",
    nearby: ["Jhang", "Toba Tek Singh", "Chiniot"] },
  { slug: "sialkot", name: "Sialkot", province: "Punjab", embassies: "none", travel: "about 3–4 hours by road", courier: "overnight courier",
    intro: "Sialkot's exporters need business visas fast, for trade fairs and buyer meetings. Agents here use us for embassy submissions in Islamabad and to check invitation letters before they are lodged.", note: "Sialkot's sports-goods and surgical-instrument exporters travel on short notice. We prioritise their invitation-letter checks and book the earliest appointments available on the official systems.",
    nearby: ["Daska", "Narowal", "Pasrur"] },
  { slug: "gujranwala", name: "Gujranwala", province: "Punjab", embassies: "none", travel: "about 3 hours by road", courier: "overnight courier",
    intro: "Gujranwala agents serve one of Punjab's largest overseas communities, with many family visit applications. We handle the Islamabad side: submissions, sponsor-document checks and collections.", note: "Many Gujranwala families have relatives abroad, so sponsor letters, relationship proof and the sponsor's documents are where these files succeed or fail. We review them line by line before submission.",
    nearby: ["Wazirabad", "Hafizabad", "Kamoke"] },
  { slug: "bahawalpur", name: "Bahawalpur", province: "Punjab", embassies: "none", travel: "a full day by road, or a flight", courier: "courier, usually 1–2 days",
    intro: "Bahawalpur agents are among the farthest in Punjab from the capital. We remove the trip: you send scans first, we confirm the file, and only then do passports travel.", note: "From Bahawalpur, Rahim Yar Khan and Cholistan, a single trip to Islamabad can cost an agent two days. We replace that with scans first and one courier round trip.",
    nearby: ["Rahim Yar Khan", "Bahawalnagar", "Lodhran"] },
  { slug: "hyderabad", name: "Hyderabad", province: "Sindh", embassies: "none", travel: "a flight from Karachi, about 2 hours in the air", courier: "courier via Karachi, usually 1–2 days",
    intro: "Hyderabad agents can reach Karachi's consulates, but many embassies accept files only in Islamabad. We cover those, plus Islamabad attestations, without your clients leaving Sindh.", note: "Hyderabad agents often use Karachi for local consulates, and us for Islamabad. We tell you file by file which city it belongs in, so nothing is posted to the wrong place.",
    nearby: ["Jamshoro", "Tando Allahyar", "Matiari"] },
  { slug: "sukkur", name: "Sukkur", province: "Sindh", embassies: "none", travel: "a long day by road, or a flight via Karachi or Multan", courier: "courier, usually 1–2 days",
    intro: "Upper Sindh's agents in Sukkur and Larkana are far from both Karachi and Islamabad. We give them one Islamabad partner for embassy files, appointments and document checks.", note: "Upper Sindh has few direct flights to Islamabad, so courier timing matters. We tell Sukkur and Larkana agents the cut-off day for each embassy so passports arrive in time.",
    nearby: ["Larkana", "Shikarpur", "Khairpur"] },
  { slug: "muzaffarabad", name: "Muzaffarabad", province: "Azad Jammu & Kashmir", embassies: "none", travel: "about 3 hours by road", courier: "next-day courier or a same-day road parcel",
    intro: "Muzaffarabad agents are close enough to visit Islamabad but lose a full day each time. We handle submissions and collections so a single courier run does the job.", note: "Road conditions in the Neelum and Jhelum valleys can change after rain or snow. We keep Muzaffarabad agents informed so passports are sent when the road is reliable.",
    nearby: ["Bagh", "Rawalakot", "Neelum"] },
  { slug: "mirpur", name: "Mirpur", province: "Azad Jammu & Kashmir", embassies: "none", travel: "about 2–3 hours by road", courier: "next-day courier", vfs: "UK visa applications (VFS Global) can be lodged in Mirpur",
    intro: "Mirpur has a UK visa centre because of its large British-Pakistani community, but other embassies are in Islamabad. Mirpur agents use us for those, and for family-visit files to Europe and the Gulf.", note: "Mirpur clients usually give UK biometrics locally, so Mirpur agents mostly need us for Schengen, Gulf and Asian embassies in Islamabad, and for family-visit files to relatives in Europe.",
    nearby: ["Kotli", "Bhimber", "Dadyal"] },
  { slug: "abbottabad", name: "Abbottabad", province: "Khyber Pakhtunkhwa", embassies: "none", travel: "about 2 hours by road", courier: "next-day courier or drop-off",
    intro: "Hazara's agents in Abbottabad are near Islamabad but not near enough to queue at embassies every week. We do the queuing, follow-ups and collections for them.", note: "Abbottabad and Mansehra are close enough for a same-day courier, which makes Hazara turnarounds nearly as fast as Islamabad's own. We collect and return without the agent travelling.",
    nearby: ["Mansehra", "Haripur", "Battagram"] },
  { slug: "mardan", name: "Mardan", province: "Khyber Pakhtunkhwa", embassies: "none", travel: "about 2 hours by motorway", courier: "next-day courier",
    intro: "Mardan agents serve the Yusufzai belt with many Gulf and family-visit travellers. We take their Islamabad embassy work and attestation runs off their hands.", note: "Mardan agents handle many Gulf visit visas and family visits. We take the Islamabad embassy runs and attestations, and run quick document checks on WhatsApp.",
    nearby: ["Swabi", "Takht-i-Bahi", "Katlang"] },
  { slug: "swat", name: "Swat", province: "Khyber Pakhtunkhwa", embassies: "none", travel: "about 3–4 hours via the Swat Motorway", courier: "courier, usually 1–2 days",
    intro: "Agents in Mingora and across Swat and Malakand have no embassies nearby. We check files on WhatsApp first and submit in Islamabad when everything is in order.", note: "Swat's tourism season keeps local agents busy in summer, the same months many clients travel abroad. Our Islamabad desk lets them keep both businesses running without a staff member on the road.",
    nearby: ["Mingora", "Buner", "Dir", "Shangla"] },
  { slug: "dera-ismail-khan", name: "Dera Ismail Khan", province: "Khyber Pakhtunkhwa", embassies: "none", travel: "about 5 hours by road", courier: "courier, usually 1–2 days",
    intro: "Southern Khyber Pakhtunkhwa's agents in D.I. Khan face a long road to the capital. We act as their Islamabad desk for embassy submissions, attestations and drop-box countries.", note: "D.I. Khan, Bannu and Tank agents have long road journeys to the capital. We confirm every file on WhatsApp before the passport is sent, so it makes the journey only once.",
    nearby: ["Bannu", "Tank", "Lakki Marwat"] },
  { slug: "gwadar", name: "Gwadar", province: "Balochistan", embassies: "none", travel: "a flight, usually via Karachi", courier: "air courier via Karachi, usually 2–3 days",
    intro: "Gwadar and Makran agents are the farthest from Islamabad of anyone we work with. We confirm the file from scans first, so passports make one round trip only.", note: "Courier from Gwadar usually routes through Karachi, so we plan Makran files with extra transit days and keep agents updated at each leg.",
    nearby: ["Turbat", "Pasni", "Panjgur"] },
];

export const b2bHref = (c?: B2BCity) => (c ? `/b2b/${c.slug}` : "/b2b");
export const b2bCity = (slug: string) => B2B_CITIES.find((c) => c.slug === slug);

export const B2B_SERVICES: { t: string; d: string; icon: string }[] = [
  { icon: "globe", t: "Embassy submission & collection in Islamabad", d: "We lodge sticker-visa files at embassies that accept applications only in Islamabad, follow up, and collect passports." },
  { icon: "shield", t: `Authorised drop box: ${DROPBOX.countries.map((c) => c[0].toUpperCase() + c.slice(1)).join(", ")}`, d: `Through ${DROPBOX.company}, authorised to accept these visa applications.` },
  { icon: "sparkle", t: "Bulk eVisa processing", d: "Single and group eVisas on the official portals, with one invoice for your agency." },
  { icon: "calendar", t: "Appointment booking", d: "Schengen, UK, US and other appointments booked on the official systems in your client's name." },
  { icon: "checklist", t: "File review before you submit", d: "We check bank statements, letters and bookings against each embassy's list and flag refusal risks." },
  { icon: "check", t: "MOFA attestation in Islamabad", d: "Attestation of degrees, marriage and birth certificates at MOFA, plus embassy legalisation where needed." },
  { icon: "plane", t: "Verifiable flight & hotel reservations", d: "Reservations that embassies can check, issued for the visa file and cancellable afterwards." },
  { icon: "users", t: "Group and corporate files", d: "Tour groups, delegations and trade-fair visitors handled as one batch with one point of contact." },
];

export const B2B_LIMITS: string[] = [
  "Visit, tourist, family and short business visas only: no work permits, study visas or immigration files.",
  "No visa is ever guaranteed. The embassy decides, and we tell you honestly when a file is weak.",
  "We refuse any file with an edited bank statement, fake booking or forged letter, and we never create such documents.",
  "We do not buy or sell embassy appointment slots; we book them on the official systems only.",
  "Official fees are passed on at cost. Our agent rate is agreed before any work starts.",
  "Embassy timelines are set by the embassy; we give realistic dates, not promises.",
];

const DROP = DROPBOX.countries.map((c) => c[0].toUpperCase() + c.slice(1)).join(", ");

export const B2B_FAQS: QA[] = [
  { q: "What is a B2B visa service?", a: "A service for travel agencies rather than travellers: you keep the client, and we handle the embassy work, submissions and follow-ups in Islamabad on your behalf." },
  { q: "Who can register as a B2B partner?", a: "Registered travel agencies and tour operators in Pakistan. Send your agency name, city and licence or business details on WhatsApp and we confirm within a working day." },
  { q: "Do you publish your B2B rates?", a: "No. Agent rates are net rates shared privately after registration, and they are lower than our published retail prices. Official embassy fees are always charged at cost." },
  { q: "Will you contact my clients directly?", a: "No. You stay the client's agent. We deal only with you unless you ask us to speak to the traveller, and we never market to your clients." },
  { q: "Can you work white-label?", a: "Yes. Letters, checklists and updates can go out without our name, so your client sees only your agency." },
  { q: "Which countries do you handle as an authorised drop box?", a: `${DROP}, through ${DROPBOX.company}.` },
  { q: "How do I send passports to Islamabad?", a: "By tracked courier to our Blue Area office, after we have confirmed the file from scans on WhatsApp. We log every passport on arrival and send you a photo receipt." },
  { q: "How long do you keep passports?", a: "Only for the embassy's processing time. They go back by tracked courier the day they are collected, unless you ask us to hold them for a second application." },
  { q: "Do you handle work or study visas?", a: "No. We specialise in visit, tourist, family and short business visas. We can refer you elsewhere for other categories." },
  { q: "Can you guarantee approvals for my clients?", a: "No one can. We review files honestly and tell you when to strengthen one before it is lodged." },
  { q: "Do you book Schengen, UK and US appointments?", a: "Yes, on the official booking systems and in the client's own name. We never trade in appointment slots." },
  { q: "Do you take group files?", a: "Yes: tour groups, family groups, delegations and trade-fair visitors, with one contact person and one invoice." },
  { q: "How does payment work?", a: "Official fees are paid before submission. Our agent fee is agreed in writing and settled by bank transfer, per file or on a monthly statement for regular partners." },
  { q: "Can you check a file before my client pays the embassy?", a: "Yes. Send the scans and we flag missing documents and refusal risks first, which saves your client a non-refundable fee." },
  { q: "Do you help with MOFA attestation?", a: "Yes, in Islamabad, together with embassy legalisation where the destination requires it." },
  { q: "What happens if a visa is refused?", a: "We read the refusal with you, explain the reason and tell you whether a reapplication makes sense and what must change first." },
  { q: `How long have you been working?`, a: `Since ${SINCE}, from Islamabad. Our office is in Blue Area, close to the diplomatic enclave and the embassies' application counters.` },
  { q: "Do you give agents a dedicated contact?", a: "Yes. Each partner agency gets one named contact and a WhatsApp group for its files, so you never explain a case twice." },
  { q: "Can you handle urgent files?", a: "Where the embassy offers a faster service or earlier appointments, we use it and tell you the real timeline before you promise anything to your client." },
  { q: "Do you share embassy updates with partner agents?", a: "Yes. Fee changes, new document rules and appointment openings are shared in our partner broadcast as soon as we confirm them." },
  { q: "Which destinations do you cover?", a: `All ${COUNTRIES.length} destinations on our site, from eVisa countries to Schengen, the UK and the US.` },
];

const EMB: Record<Embassies, (c: B2BCity) => string> = {
  consulates: (c) => `${c.name} has several consulates and visa centres, but many embassies accept applications only in Islamabad.`,
  some: (c) => `${c.name} has a few consulates and visa centres; most embassies, and MOFA attestation, are in Islamabad.`,
  none: (c) => `There are no foreign embassies or consulates in ${c.name} for most destinations; they are in Islamabad.`,
};
export const embassyLine = (c: B2BCity) => EMB[c.embassies](c);

export function cityFaqs(c: B2BCity): QA[] {
  const pick = (k: number) => B2B_FAQS.filter((_, i) => (i + k) % 2 === 0).slice(0, 10);
  const k = c.slug.length;
  return [
    { q: `Are there embassies in ${c.name}?`, a: `${embassyLine(c)}${c.vfs ? ` ${c.vfs}.` : ""}` },
    { q: `How do ${c.name} agents send passports to Islamabad?`, a: `Most use ${c.courier}. We confirm the file from scans first, so passports travel only when everything is ready.` },
    { q: `How far is ${c.name} from your Islamabad office?`, a: `Travel time is ${c.travel}. Working with us means neither you nor your client has to make that trip for the embassy.` },
    { q: `Do you have an office in ${c.name}?`, a: `No. We work from one office in Blue Area, Islamabad, and serve ${c.name} agents remotely on WhatsApp, email and courier. That keeps our costs, and your rates, down.` },
    { q: `Do you work with agents across ${c.province}?`, a: `Yes, including ${c.nearby.join(", ")} and the rest of ${c.province}.` },
    { q: `Which ${c.name} files must go through Islamabad?`, a: `Files for embassies without a visa centre in ${c.name}, MOFA attestations, and our drop-box countries (${DROP}). We tell you per file whether it can be lodged locally.` },
    { q: `Can ${c.name} clients avoid travelling to Islamabad?`, a: c.vfs ? `Often, yes. ${c.vfs}, so those biometrics can be given locally; for Islamabad-only embassies that need the applicant in person, we book the slot so the client travels once.` : `For eVisas, drop-box countries and most document-only embassies, yes. Embassies that take biometrics or interviews need the client in person once; we book the appointment so it is a single trip from ${c.name}.` },
    { q: `How quickly can you start on a file from ${c.name}?`, a: `The same working day we receive the scans. We reply with a checklist of anything missing, then you send the passport by ${c.courier}.` },
    { q: `Do you work with sub-agents in ${c.nearby[0]}?`, a: `Yes. Agencies in ${c.nearby[0]} and other towns around ${c.name} register in the same way and get the same net rates.` },
    { q: `What should ${c.name} agents know before sending passports?`, a: c.note ?? "Send scans first, use tracked courier, and include a covering sheet with your agency name and file reference." },
    ...pick(k),
  ];
}
