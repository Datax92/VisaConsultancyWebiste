// Refusal reasons, from the cases our team actually handles (owner's notes, Dec 2026).
// Strict countries (USA, UK, Schengen, Canada, Australia, NZ, Ireland) get the strict list plus
// the legal ground their refusal letters quote; Asian sticker visas get the Asian list.
import type { Country } from "./countries";

export const STRICT_SLUGS = ["united-states", "united-kingdom", "ireland", "canada", "australia", "new-zealand"];
export const isStrict = (c: Pick<Country, "slug" | "region">) => c.region === "schengen" || STRICT_SLUGS.includes(c.slug);
export const isAsian = (c: Pick<Country, "region">) => ["southeast-asia", "east-asia", "south-asia", "central-asia"].includes(c.region);

/** What sinks most USA / UK / Schengen / Canada / Australia files from Pakistan. */
export const STRICT_REASONS = [
  "A new passport with no travel history: officers have nothing to show you went abroad and came back",
  "Ties to Pakistan that aren't proven on paper: job, business, property and family left behind",
  "A bank balance bigger than your salary or business records can explain",
  "Funds, purpose and itinerary that don't tell one believable story",
  "A previous refusal or overstay left off the form",
];

/** What sinks most Asian sticker-visa files (Malaysia, Thailand, China, Japan, Korea…). */
export const ASIAN_REASONS = [
  "A bank statement that isn't genuine, or doesn't follow the embassy's rule on period, balance or bank stamp",
  "Salaried applicants without recent salary slips or an employer NOC",
  "Business owners with no NTN or no filed FBR tax returns",
  "A passport flagged as blacklisted, deported or blocked",
];

export type Ground = { country: string; letter: string; means: string; fix: string; anchor: string };

/** The ground each strict country's refusal letter quotes. Keyed by country slug; "schengen" covers all 29 states. */
export const GROUNDS: Record<string, Ground> = {
  "united-states": {
    country: "USA", anchor: "usa", letter: "Section 214(b)",
    means: "The officer wasn't convinced, in a two-minute interview, that you will return to Pakistan. It is not a judgement on your documents; they are rarely read.",
    fix: "Reapply only when something real has changed: a new job, a promotion, a business that grew, trips to other countries. Keep answers short and identical to your DS-160.",
  },
  "united-kingdom": {
    country: "UK", anchor: "uk", letter: "Paragraph V 4.2 (Appendix Visitor)",
    means: "Not satisfied you are a genuine visitor who will leave, or that the money for the trip is really yours and available.",
    fix: "Explain every large deposit with its source document, match leave dates to the employer letter, and answer each point in the letter. There is no appeal for UK visitor visas, so a fixed new application is the route.",
  },
  schengen: {
    country: "Schengen", anchor: "schengen", letter: "Standard Schengen refusal form",
    means: "The grounds ticked are usually purpose and conditions of stay not justified, intention to leave not established, means of subsistence not sufficient, or documents judged unreliable.",
    fix: "Apply to the country of your main stay, book every night, keep insurance at €30,000 or more, and explain any unusual deposit. You can appeal within the deadline printed on the letter, or reapply.",
  },
  canada: {
    country: "Canada", anchor: "canada", letter: "IRPR 179(b)",
    means: "The officer isn't satisfied you will leave Canada at the end of your stay, usually citing family ties, purpose of visit, travel history or finances.",
    fix: "Order your GCMS notes to read the officer's real reasons, then answer each one in the new application with evidence, not explanations.",
  },
  australia: {
    country: "Australia", anchor: "australia", letter: "Genuine visitor requirement (subclass 600)",
    means: "Not satisfied the visit is genuine and temporary: weak reasons to return, or a purpose that doesn't fit the funds and itinerary.",
    fix: "Show what brings you back (job, business, family, studies) and a plan the money clearly covers. Never submit a doubtful document: false documents bring a multi-year ban.",
  },
  "new-zealand": {
    country: "New Zealand", anchor: "new-zealand", letter: "Not a bona fide visitor",
    means: "Immigration New Zealand isn't satisfied the trip is genuine or that you will leave on time.",
    fix: "Same as Australia: documented ties, enough funds for the whole stay, and an itinerary that matches the bookings.",
  },
  ireland: {
    country: "Ireland", anchor: "ireland", letter: "Obligations to return / finances not shown",
    means: "The officer wasn't satisfied with your ties to Pakistan or the source of your funds.",
    fix: "Ireland allows an appeal within two months of the refusal. Answer each listed reason with new evidence, not the same file again.",
  },
};

export const groundFor = (c: Pick<Country, "slug" | "region">): Ground | undefined =>
  GROUNDS[c.slug] ?? (c.region === "schengen" ? GROUNDS.schengen : undefined);
