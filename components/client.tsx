"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type Lite = { slug: string; href: string; name: string; code: string; region: string; route: string; routeLabel: string; fee: string; processing: string };

export function CountryExplorer({ items, regions }: { items: Lite[]; regions: [string, string][] }) {
  const [q, setQ] = useState("");
  const [region, setRegion] = useState("all");
  const [easy, setEasy] = useState(false);
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return items.filter(
      (c) =>
        (region === "all" || c.region === region) &&
        (!easy || ["evisa", "eta", "voa", "visafree"].includes(c.route)) &&
        (!s || c.name.toLowerCase().includes(s)),
    );
  }, [q, region, easy, items]);

  return (
    <div>
      <div className="search glass">
        <input aria-label="Search countries" placeholder="Search a country — e.g. Malaysia, Schengen, Baku…" value={q} onChange={(e) => setQ(e.target.value)} />
        <span className="tag" style={{ alignSelf: "center" }}>{list.length}</span>
      </div>
      <div className="filters" role="group" aria-label="Filter by region">
        <button aria-pressed={region === "all"} onClick={() => setRegion("all")}>All</button>
        {regions.map(([k, v]) => (
          <button key={k} aria-pressed={region === k} onClick={() => setRegion(k)}>{v}</button>
        ))}
        <button aria-pressed={easy} onClick={() => setEasy(!easy)}>⚡ Online / on arrival only</button>
      </div>
      <div className="grid g4">
        {list.map((c) => (
          <Link key={c.slug} href={c.href} className="ccard glass">
            <div className="top">
              <img className="flag" src={`https://flagcdn.com/w80/${c.code}.png`} alt="" loading="lazy" width={40} height={28} />
              <div>
                <b>{c.name}</b>
                <div className="muted small">{c.processing}</div>
              </div>
            </div>
            <div className="meta"><span className={`tag t-${c.route}`}>{c.routeLabel}</span></div>
            <div className="fee">Official fee: {c.fee}</div>
          </Link>
        ))}
      </div>
      {list.length === 0 && <p className="muted">No match — ask us on WhatsApp, we cover more countries than are listed here.</p>}
    </div>
  );
}

export function CostCalculator({ name, officialPKR, prices, whatsapp, feeNote }: { name: string; officialPKR: number; prices: { basic: number; standard: number; premium: number }; whatsapp: string; feeNote?: string }) {
  const [pkg, setPkg] = useState<"basic" | "standard" | "premium">("standard");
  const [adults, setAdults] = useState(1);
  const [kids, setKids] = useState(0);
  const people = adults + kids;
  // children usually pay a reduced service fee; official fee charged per person (estimate)
  const service = prices[pkg] * adults + Math.round(prices[pkg] * 0.6) * kids;
  const official = officialPKR * people;
  const total = service + official;
  const fmt = (n: number) => "PKR " + n.toLocaleString("en-PK");
  const msg = `Hi! Estimate for ${name}: ${pkg} package, ${adults} adult(s), ${kids} child(ren). Total shown: ${fmt(total)}.`;
  return (
    <div className="glass card calc">
      <h3>Trip cost estimator</h3>
      <label htmlFor="pkg">Package</label>
      <select id="pkg" value={pkg} onChange={(e) => setPkg(e.target.value as typeof pkg)}>
        <option value="basic">Basic</option>
        <option value="standard">Standard</option>
        <option value="premium">Premium</option>
      </select>
      <div className="grid g2" style={{ gap: 10 }}>
        <div>
          <label htmlFor="ad">Adults</label>
          <input id="ad" type="number" min={1} max={20} value={adults} onChange={(e) => setAdults(Math.max(1, +e.target.value || 1))} />
        </div>
        <div>
          <label htmlFor="ch">Children</label>
          <input id="ch" type="number" min={0} max={20} value={kids} onChange={(e) => setKids(Math.max(0, +e.target.value || 0))} />
        </div>
      </div>
      <div className="total">
        <span className="muted small">Estimated total</span>
        <b>{fmt(total)}</b>
        <span className="small muted">{feeNote ? `Service ${fmt(service)} + official fee (${feeNote})` : `Service ${fmt(service)} + official ≈ ${fmt(official)}`}</span>
      </div>
      <a className="btn btn-wa" style={{ marginTop: 12, width: "100%", justifyContent: "center" }} href={`${whatsapp}?text=${encodeURIComponent(msg)}`}>
        Get exact quote
      </a>
      <p className="small muted mb0" style={{ marginTop: 10 }}>Estimate only. Official fees change with exchange rates; child fees vary by country.</p>
    </div>
  );
}
