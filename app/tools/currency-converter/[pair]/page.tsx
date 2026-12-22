import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CorePage } from "@/components/CorePage";
import { CurrencyConverter } from "@/components/tools2";
import { JsonLd } from "@/components/ui";
import { RATES, feeText, type Country } from "@/lib/countries";
import { countryHref } from "@/lib/routes";
import { pickBank, type QA } from "@/lib/faqs";
import { fmtPKR } from "@/lib/site";
import { seoTitle, seoDescription, ogFor, twFor } from "@/lib/seo";
import { pageLd } from "@/lib/schema";
import { hasRequirementsPage, requirementsHref, plainName } from "@/lib/requirements";
import {
  CURRENCY_NAMES, LIVE_RATES_URL, LIVE_RATES_CREDIT, PAIR_CODES, pairSlug, pairFor, pairHref, countriesUsing, feesIn, builtInRate,
} from "@/lib/currency";

export const dynamicParams = false;
export const generateStaticParams = () => PAIR_CODES.map((c) => ({ pair: pairSlug(c) }));

/** Gulf currencies fixed to the US dollar (official pegs). */
const USD_PEG: Record<string, string> = { AED: "3.6725", SAR: "3.75", QAR: "3.64", OMR: "0.3845" };
const num = (v: number) => v.toLocaleString("en-US", { maximumFractionDigits: v < 1 ? 4 : v < 100 ? 2 : 0 });

export async function generateMetadata({ params }: { params: Promise<{ pair: string }> }): Promise<Metadata> {
  const code = pairFor((await params).pair);
  if (!code) return {};
  const name = CURRENCY_NAMES[code];
  const path = pairHref(code);
  const title = seoTitle(`${code} to PKR Today: ${name} Rate in Pakistan`, "Live Rate");
  const fees = feesIn(code).length;
  const description = seoDescription(`Convert ${code} to PKR at the latest daily rate: 1 ${code} ≈ PKR ${num(builtInRate(code))} (December 2026 check). ${fees ? `${fees} visa fee${fees > 1 ? "s" : ""} charged in ${code}, shown in rupees.` : `${name} amounts for visas and travel in rupees.`}`);
  return { title, description, alternates: { canonical: path }, openGraph: ogFor(path, title, description), twitter: twFor(title, description) };
}

const linkFor = (c: Country) => (hasRequirementsPage(c) ? requirementsHref(c) : countryHref(c));

export default async function Page({ params }: { params: Promise<{ pair: string }> }) {
  const code = pairFor((await params).pair);
  if (!code) notFound();
  const name = CURRENCY_NAMES[code];
  const r = builtInRate(code);
  const fees = feesIn(code).sort((a, b) => (b.fee!.amount - a.fee!.amount) || a.name.localeCompare(b.name));
  const users = countriesUsing(code);
  const typical = fees.length ? String(fees.map((c) => c.fee!.amount).sort((a, b) => a - b)[Math.floor(fees.length / 2)]) : "100";
  const others = PAIR_CODES.filter((c) => c !== code).slice(0, 8);
  const answer = `1 ${code} is about PKR ${num(r)} and PKR 1,000 is about ${code} ${num(1000 / r)} at our December 2026 check; the converter loads the latest daily rate. ${fees.length ? `${fees.length} ${fees.length > 1 ? "countries charge" : "country charges"} Pakistani visa applicants in ${code}. ` : ""}${users.length ? `${users.map(plainName).slice(0, 3).join(", ")}${users.length > 3 ? " and others" : ""} ${users.length > 1 ? "use" : "uses"} the ${name}.` : ""}`;

  const faqs: QA[] = [
    { q: `What is 1 ${code} in Pakistani rupees today?`, a: `About PKR ${num(r)} at our December 2026 check. The converter above shows the latest daily market rate; banks, exchange companies and visa centres apply their own rate and margin.` },
    { q: `How much is ${code} ${typical} in PKR?`, a: `About ${fmtPKR(Number(typical) * r)} at the indicative rate. ${fees.length ? `${code} ${typical} is a typical visa fee in this currency.` : ""}` },
    { q: `How many ${code} is PKR 100,000?`, a: `About ${code} ${num(100000 / r)} before any bank or exchange margin.` },
    ...(USD_PEG[code] ? [{ q: `Is the ${name} fixed to the US dollar?`, a: `Yes. The ${code} is pegged at ${USD_PEG[code]} per US dollar, so its rupee value moves almost exactly with the USD to PKR rate.` }] : []),
    ...(fees.length ? [{ q: `Which visa fees are charged in ${code}?`, a: `${fees.slice(0, 6).map((c) => `${plainName(c)} (${feeText(c.fee)})`).join(", ")}${fees.length > 6 ? ` and ${fees.length - 6} more, listed on this page` : ""}.` }] : []),
    { q: `Should I pay a ${code} visa fee by card or in cash?`, a: "Follow what the visa centre or portal accepts. Online portals take international cards (your bank adds a margin); visa centres in Pakistan usually collect the fee in rupees at their own rate." },
    { q: `Is this the open market rate for ${code}?`, a: `No. It is a market reference rate. Exchange companies in Pakistan quote separate open-market buying and selling prices for ${code}, so ask for the selling price if you are buying.` },
    { q: `Where can I buy ${code} in Pakistan?`, a: "From a bank or an exchange company licensed by the State Bank of Pakistan. Keep the encashment receipt, and check the current State Bank rules on how much foreign cash you can carry when you leave." },
  ];
  const all = [...faqs, ...pickBank(["money", "general"], 20, `fx-${code}`)].filter((q, i, a) => a.findIndex((x) => x.q === q.q) === i).slice(0, 22);

  return (
    <CorePage
      crumb={`${code} to PKR`}
      parent={{ name: "Currency converter", href: "/tools/currency-converter" }}
      eyebrow={`Free tool · ${name}`}
      h1={`${code} to PKR today: ${name} to Pakistani Rupee converter`}
      lead={`Convert ${name} to rupees and back at the latest daily rate, with an optional bank margin${fees.length ? `, and see every visa fee charged in ${code} in PKR` : ""}.`}
      answer={answer}
      faqs={all}
    >
      <CurrencyConverter rates={RATES} names={CURRENCY_NAMES} liveUrl={LIVE_RATES_URL} credit={LIVE_RATES_CREDIT} from={code} to="PKR" amount={typical} showCommon={false} />

      {fees.length > 0 && (
        <div className="block glass">
          <h2 className="mt0">Visa fees charged in {code}, in rupees</h2>
          <p>Official fees for a Pakistani adult, converted at the December 2026 rate (1 {code} ≈ PKR {num(r)}). Our service fee is separate.</p>
          <div className="tbl-wrap"><table className="tbl">
            <thead><tr><th>Country</th><th>Official fee</th><th>≈ PKR</th></tr></thead>
            <tbody>{fees.map((c) => (
              <tr key={c.slug}><td><Link href={linkFor(c)}>{plainName(c)}</Link></td><td>{feeText(c.fee)}</td><td>{fmtPKR(c.fee!.amount * r)}</td></tr>
            ))}</tbody>
          </table></div>
        </div>
      )}

      {users.length > 0 && (
        <div className="block glass">
          <h2 className="mt0">Where you will spend {name}s</h2>
          <p>{users.length === 1 ? `The ${name} is the currency of ${plainName(users[0])}.` : `The ${name} is used in ${users.length} destinations we cover.`} Suggested funds for one adult, from our country guides:</p>
          <div className="tbl-wrap"><table className="tbl">
            <thead><tr><th>Destination</th><th>Suggested funds</th></tr></thead>
            <tbody>{users.slice(0, 30).map((c) => <tr key={c.slug}><td><Link href={linkFor(c)}>{plainName(c)}</Link></td><td>{c.funds}</td></tr>)}</tbody>
          </table></div>
        </div>
      )}

      <div className="block glass">
        <h2 className="mt0">Other currencies</h2>
        <ul className="plain cols2 mb0">{others.map((c) => <li key={c}><Link href={pairHref(c)}>{c} to PKR ({CURRENCY_NAMES[c]})</Link></li>)}</ul>
        <p className="small mb0" style={{ marginTop: 10 }}><Link href="/tools/bank-balance-calculator">Bank balance calculator</Link> · <Link href="/tools/visa-cost-calculator">Trip & visa cost calculator</Link></p>
      </div>
      <JsonLd data={pageLd({ path: pairHref(code), name: `${code} to PKR converter`, description: answer })} />
    </CorePage>
  );
}
