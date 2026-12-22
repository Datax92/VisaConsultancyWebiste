// Currency data for the converter and the "<code>-to-pkr" pages.
// Built-in rates (RATES in lib/countries.ts) are the fallback; the converter loads
// daily rates in the browser from ExchangeRate-API's free endpoint (attribution required).
import { COUNTRIES, RATES, type Country } from "./countries";

export const LIVE_RATES_URL = "https://open.er-api.com/v6/latest/PKR";
export const LIVE_RATES_CREDIT = { label: "Rates by Exchange Rate API", url: "https://www.exchangerate-api.com" };

export const CURRENCY_NAMES: Record<string, string> = {
  PKR: "Pakistani Rupee", USD: "US Dollar", EUR: "Euro", GBP: "British Pound", AED: "UAE Dirham", SAR: "Saudi Riyal",
  QAR: "Qatari Riyal", OMR: "Omani Rial", BHD: "Bahraini Dinar", KWD: "Kuwaiti Dinar", JOD: "Jordanian Dinar",
  EGP: "Egyptian Pound", TRY: "Turkish Lira", IRR: "Iranian Rial", MYR: "Malaysian Ringgit", SGD: "Singapore Dollar",
  THB: "Thai Baht", IDR: "Indonesian Rupiah", VND: "Vietnamese Dong", CAD: "Canadian Dollar", AUD: "Australian Dollar",
  NZD: "New Zealand Dollar", JPY: "Japanese Yen", CNY: "Chinese Yuan", HKD: "Hong Kong Dollar", KRW: "South Korean Won",
  ZAR: "South African Rand", MAD: "Moroccan Dirham", TND: "Tunisian Dinar", LKR: "Sri Lankan Rupee", NPR: "Nepalese Rupee",
  BDT: "Bangladeshi Taka", AZN: "Azerbaijani Manat", UZS: "Uzbek Som", KZT: "Kazakh Tenge", KGS: "Kyrgyz Som",
  TJS: "Tajik Somoni", MXN: "Mexican Peso", BRL: "Brazilian Real", ARS: "Argentine Peso", COP: "Colombian Peso",
  CLP: "Chilean Peso", RSD: "Serbian Dinar", GEL: "Georgian Lari", RUB: "Russian Ruble", BYN: "Belarusian Ruble",
  KES: "Kenyan Shilling", TZS: "Tanzanian Shilling", RWF: "Rwandan Franc", ETB: "Ethiopian Birr", UGX: "Ugandan Shilling",
  MGA: "Malagasy Ariary", SCR: "Seychellois Rupee", VUV: "Vanuatu Vatu", WST: "Samoan Tala", BBD: "Barbadian Dollar",
  XCD: "East Caribbean Dollar", TTD: "Trinidad Dollar", BND: "Brunei Dollar", CHF: "Swiss Franc", SEK: "Swedish Krona",
  NOK: "Norwegian Krone", DKK: "Danish Krone", PLN: "Polish Zloty", CZK: "Czech Koruna", HUF: "Hungarian Forint",
  RON: "Romanian Leu", PHP: "Philippine Peso", MVR: "Maldivian Rufiyaa", INR: "Indian Rupee",
};

/** Currencies with their own page, in rough order of how often Pakistani travellers need them. */
export const PAIR_CODES = ["EUR", "GBP", "USD", "AED", "SAR", "MYR", "THB", "SGD", "TRY", "QAR", "OMR", "KWD", "CAD", "AUD", "CNY", "JPY"] as const;

export const pairSlug = (code: string) => `${code.toLowerCase()}-to-pkr`;
export const pairHref = (code: string) => `/tools/currency-converter/${pairSlug(code)}`;
export const pairFor = (slug: string) => PAIR_CODES.find((c) => pairSlug(c) === slug) ?? null;

/** Visa destinations that use this currency (from the country data). */
export const countriesUsing = (code: string): Country[] =>
  COUNTRIES.filter((c) => !c.advisory && new RegExp(`\\(${code}\\)`).test(c.currency));

/** Visa fees charged in this currency, even where the country uses another one (e.g. EUR for Schengen states, USD for many eVisas). */
export const feesIn = (code: string): Country[] =>
  COUNTRIES.filter((c) => !c.advisory && c.fee && c.fee.cur === code && c.fee.amount > 0);

export const builtInRate = (code: string) => RATES[code] ?? 0;
