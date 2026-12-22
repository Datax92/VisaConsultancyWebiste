// Sections and questions that the top Google results for "<country> visit visa for Pakistani"
// all cover: validity vs stay, US/UK/Schengen holders,
// airport checks before flying, arrival cards, rejection and re-applying. Written from our own data.
import { Country, ROUTE_LABEL, lcFirst } from "./countries";
import type { QA } from "./faqs";
import { an } from "./faqs";
import { VISA_STATUS, STATUS_CHECKED } from "./status";

/** Digital arrival cards Pakistani visitors must (or should) file before landing. */
export const ARRIVAL_CARD: Record<string, { name: string; when: string; url: string; required: boolean }> = {
  malaysia: { name: "Malaysia Digital Arrival Card (MDAC)", when: "within 3 days before arrival", url: "https://imigresen-online.imi.gov.my/mdac/main", required: true },
  singapore: { name: "SG Arrival Card", when: "within 3 days before arrival", url: "https://eservices.ica.gov.sg/sgarrivalcard/", required: true },
  thailand: { name: "Thailand Digital Arrival Card (TDAC)", when: "within 3 days before arrival", url: "https://tdac.immigration.go.th/", required: true },
  indonesia: { name: "All Indonesia arrival declaration", when: "online before you land", url: "https://allindonesia.imigrasi.go.id/", required: true },
  japan: { name: "Visit Japan Web", when: "before departure (optional, but it speeds up immigration and customs)", url: "https://www.vjw.digital.go.jp/", required: false },
};

const PRE = ["evisa", "eta"];
const host = (u: string) => { try { return new URL(u).hostname; } catch { return u; } };

export function usUkSchengen(c: Country): { verdict: string; detail: string } {
  if (c.shortcut) return { verdict: "Yes, it can help you skip or simplify the visa", detail: c.shortcut };
  if (c.route === "visafree") return { verdict: "Not needed", detail: `Pakistani passport holders already enter ${c.name} without a visa. A US, UK or Schengen visa still reassures the airline and immigration officer that you travel and return.` };
  if (c.route === "conditional") return { verdict: "Yes, it is the condition", detail: `${c.name} admits Pakistanis on this route only with a valid US, UK or Schengen visa (check that it is valid for the whole stay and has been used once if required).` };
  const strict = ["schengen", "europe", "americas", "oceania", "east-asia"].includes(c.region);
  return {
    verdict: "No exemption, but it strengthens your file",
    detail: strict
      ? `${c.name} still requires its own visa. A visa from the US, UK, Canada or a Schengen country that you used and returned on time is the strongest travel history you can show, so attach copies of the visa and its entry and exit stamps.`
      : `${c.name} has no visa waiver for holders of these visas, so you still need the ${ROUTE_LABEL[c.route].toLowerCase()}. Add copies of any US, UK, Canada or Schengen visas you have used: they show you return home on time.`,
  };
}

export function validityStay(c: Country): [string, string][] {
  return [
    ["Length of stay", `${c.stay}. Overstaying, even by a day, is recorded and hurts every future application.`],
    ["Visa validity", PRE.includes(c.route)
      ? `The window in which you must make the trip, printed on the ${c.route === "eta" ? "ETA" : "eVisa"} as "valid until". Enter before that date; your stay is counted from the day you land.`
      : c.route === "voa" || c.route === "visafree"
        ? "Not applicable before travel: your permission starts at the immigration desk when you land."
        : `The dates printed on the visa sticker. Enter after "valid from" and leave before "valid until", even if the stay allowed is longer.`],
    ["Entries", PRE.includes(c.route) || c.route === "voa" ? "Normally single entry: leaving the country ends the visa." : "Single or multiple, as printed on the visa. First-time applicants usually get single entry."],
  ];
}

export function beforeYouFly(c: Country): string[] {
  const card = ARRIVAL_CARD[c.slug];
  return [
    `Print your ${PRE.includes(c.route) ? (c.route === "eta" ? "ETA" : "eVisa") : c.route === "voa" ? "visa-on-arrival documents" : c.route === "visafree" ? "hotel booking and return ticket" : "visa page copy"} and keep it with your passport: the airline checks it at check-in in Pakistan.`,
    "FIA immigration at the Pakistani airport may ask for your return ticket, hotel booking, the purpose of the trip and how you are paying for it. Answer simply and carry printouts.",
    `Keep your bank statement on your phone (suggested closing balance for one person: ${c.funds}) and carry enough cash or card for the whole stay.`,
    ...(card ? [`File the ${card.name} ${card.when}${card.required ? "; it is compulsory" : ""}.`] : []),
    "Make sure your passport has at least 6 months' validity left and two blank pages.",
  ];
}

export function serpFaqs(c: Country): QA[] {
  const n = c.name;
  const sc = usUkSchengen(c);
  const card = ARRIVAL_CARD[c.slug];
  const out: QA[] = [
    {
      q: VISA_STATUS[c.slug] ? `Is the ${n} visa open or not for Pakistanis?` : `Is the ${n} visa open for Pakistani citizens in 2026?`,
      a: c.advisory
        ? `There is an official travel advisory for ${n}; leisure travel is not advised for Pakistani citizens at the moment.`
        : VISA_STATUS[c.slug]
        ? `${VISA_STATUS[c.slug].short} (checked ${STATUS_CHECKED}). ${VISA_STATUS[c.slug].detail} ${VISA_STATUS[c.slug].confirm}`
        : `Yes. Pakistani passport holders can apply now: the route is ${ROUTE_LABEL[c.route].toLowerCase()}, through ${lcFirst(c.applyAt)}, with processing of ${c.processing.toLowerCase()}.`,
    },
    {
      q: `Does ${n} offer visa on arrival for Pakistanis?`,
      a: c.route === "voa" ? `Yes. ${n} issues a visa on arrival to Pakistani passport holders. Carry your return ticket, hotel booking and enough funds, as the officer can still refuse entry.`
        : c.route === "visafree" ? `No visa is needed at all: Pakistani passport holders enter ${n} visa-free for ${c.stay.toLowerCase()}.`
        : `No. You need the ${ROUTE_LABEL[c.route].toLowerCase()} before you fly; airlines will not board you without it.${c.shortcut ? " " + c.shortcut : ""}`,
    },
    {
      q: `Which ${n} visa website is official?`,
      a: `The official source is ${host(c.portal)}. Look-alike websites with similar names charge extra fees for the same form, so type the address yourself or follow the link on this page.`,
    },
    {
      q: `Can I visit ${n} with a US, UK or Schengen visa?`,
      a: `${sc.verdict}. ${sc.detail}`,
    },
    {
      q: `What is the difference between ${an(n)} visa's validity and length of stay?`,
      a: `Validity is the window in which you may enter ${n}; length of stay is how long you may remain once you arrive (${c.stay.toLowerCase()}). You must respect both.`,
    },
    {
      q: `Can I reapply if my ${n} visa is rejected?`,
      a: `Yes, there is no waiting period in most cases, but reapply only after fixing the reason given in the refusal${["schengen", "europe"].includes(c.region) ? " letter (the ticked box tells you which condition was not met)" : ""}. Sending the same file again usually gets the same answer. Our refusal review checks the file before you reapply.`,
    },
    {
      q: `What do FIA officers check at the airport when travelling to ${n}?`,
      a: `FIA immigration may check your ${PRE.includes(c.route) ? "printed eVisa" : "visa"}, return ticket, hotel booking and the purpose of your trip, and ask how you are paying for it. Carry printouts, enough cash or card for the stay, and your bank statement (suggested balance for one person: ${c.funds}).`,
    },
  ];
  if (card) out.push({ q: `Do I need to fill an arrival card for ${n}?`, a: `${card.required ? "Yes" : "It is optional"}: the ${card.name}, filed online ${card.when} at ${host(card.url)}. It is free; do not pay any website to submit it.` });
  return out;
}
