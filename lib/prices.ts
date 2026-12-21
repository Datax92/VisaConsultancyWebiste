// Per-country prices, matched to the O.S Travels & Tours price list
// (ostravels.com/visa/ and /schengen-visa-file-processing/, "Current prices (October 2026)").
// Countries listed there take that price as our Basic package; Standard and Premium keep the tier's step-up.
// Countries not listed there (or "on request") keep the tier price from PACKAGES.
// REVIEW: re-check against ostravels.com whenever its price list changes.
import { RATES, type Country } from "./countries";
import { PACKAGES } from "./site";

const RATES_USD = RATES.USD;

type OsPrice = {
  pkr: number;
  /** "visa" = O.S visa-service price (inclusions not stated on ostravels.com); "file" = visa file processing (official fee extra). */
  kind: "visa" | "file";
  from?: boolean;
  usd?: number;
};

const usd = (n: number): OsPrice => ({ pkr: Math.round((n * RATES_USD) / 500) * 500, kind: "visa", usd: n });
const v = (pkr: number, from = false): OsPrice => ({ pkr, kind: "visa", from });
const f = (pkr: number): OsPrice => ({ pkr, kind: "file" });

export const OS_PRICES: Record<string, OsPrice> = {
  // Visa services (ostravels.com/visa/)
  malaysia: v(18000), kazakhstan: v(25000), indonesia: v(30000, true), thailand: v(16000),
  azerbaijan: v(15000, true), nepal: v(15000), egypt: v(25000), vietnam: v(15000),
  tajikistan: usd(160), uzbekistan: usd(150), china: v(25000), philippines: v(25000),
  "sri-lanka": v(10000), cambodia: v(15000), turkey: v(15000), "hong-kong": v(25000),
  japan: v(20000), "south-korea": v(25000), "south-africa": v(25000), morocco: v(20000),
  kenya: v(25000), uganda: v(25000), ethiopia: v(25000), tanzania: v(30000),
  bahrain: v(25000, true), bangladesh: v(45000),
  // Visa file processing (ostravels.com/schengen-visa-file-processing/)
  france: f(30000), spain: f(30000), "united-kingdom": f(55000), "united-states": f(30000),
  australia: f(35000), canada: f(40000), belgium: f(30000), netherlands: f(30000),
  poland: f(30000), germany: f(30000), italy: f(30000), hungary: f(30000), greece: f(30000),
  "czech-republic": f(30000), switzerland: f(30000), portugal: f(30000), denmark: f(30000),
  sweden: f(30000), norway: f(30000), "new-zealand": f(45000),
};

export type Pkg = { label: string; note: string; basic: number; standard: number; premium: number; os?: OsPrice };

/** Package prices for one country: O.S Travels price where listed, otherwise the tier price. */
export function pkgFor(c: Pick<Country, "slug" | "tier">): Pkg {
  const t = PACKAGES[c.tier];
  const os = OS_PRICES[c.slug];
  if (!os) return t;
  return { ...t, basic: os.pkr, standard: os.pkr + (t.standard - t.basic), premium: os.pkr + (t.premium - t.basic), os };
}

/** Short label under a price. */
export const priceNote = (p: Pkg) =>
  p.os?.kind === "visa" ? "Visa price · confirm inclusions on WhatsApp" : "Our service fee · official fee extra";
