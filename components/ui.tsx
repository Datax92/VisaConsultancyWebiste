import { GBP_RATING } from "@/lib/reviews";
import { MapEmbed } from "./MapEmbed";
import Link from "next/link";
import { priceFor, priceText, priceKind, priceNote, INCLUDES, type Price } from "@/lib/prices";
import { countryHref, articleHref } from "@/lib/routes";
import { LogoImage, LogoIcon } from "./Logo";
import { SocialIcon, Icon } from "./Icon";
import { OpenStatus, NavLink, SectionMark, MenuBehaviour, ThemeToggle, SearchPalette } from "./header-client";
import { TOOLS } from "@/lib/tools";
import { SITE, NETWORK, PACKAGES, fmtPKR } from "@/lib/site";
import { COUNTRIES, Country, feeText, pageSlug, ROUTE_LABEL, ROUTE_SHORT, shortStay } from "@/lib/countries";
import { HUBS, SERVICES, GUIDES, CITIES } from "@/lib/pages";
import type { QA } from "@/lib/faqs";

export const flagUrl = (code: string, w: 40 | 80 = 80) => `/flags/w${w}/${code}.png`;

export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function Aurora() {
  return (
    <div className="aurora" aria-hidden>
      <span />
      <span />
      <span />
    </div>
  );
}

const popular = COUNTRIES.filter((c) => c.popular);

const SVC_ICON: Record<string, [string, string]> = {
  "visit-visa": ["plane", "#3b82f6"], "family-visit-visa": ["heart", "#ec4899"], "business-visa": ["briefcase", "#f59e0b"],
  "air-ticketing": ["plane", "#06b6d4"], "hotel-booking": ["home", "#8b5cf6"], "travel-insurance": ["shield", "#22c55e"],
  "embassy-appointment-booking": ["calendar", "#6366f1"], "umrah-packages": ["globe", "#10b981"], "holiday-tour-packages": ["sparkle", "#f97316"],
  "document-attestation": ["checklist", "#64748b"], "visa-refusal-review": ["alert", "#f43f5e"], "flight-hotel-reservation-for-visa": ["mail", "#0ea5e9"],
};
const SOCIAL: [string, string, string][] = [["facebook", "Facebook", SITE.socials.facebook], ["instagram", "Instagram", SITE.socials.instagram], ["youtube", "YouTube", SITE.socials.youtube]];

export function Header() {
  const hubsBy = (slugs: string[]) => slugs.map((s) => HUBS.find((h) => h.slug === s)).filter(Boolean) as typeof HUBS;
  const regionHubs = hubsBy(["schengen-visa-from-pakistan", "gulf-visit-visa-from-pakistan", "uk-and-non-schengen-europe-visa", "middle-east-visa-from-pakistan", "asia-visa-from-pakistan", "central-asia-visa-from-pakistan", "africa-visa-from-pakistan", "americas-visa-from-pakistan", "oceania-visa-from-pakistan"]);
  const typeHubs = hubsBy(["e-visa-countries-for-pakistani", "visa-on-arrival-countries-for-pakistani", "visa-free-countries-for-pakistani-passport", "easiest-visa-countries-for-pakistani", "cheapest-countries-to-visit-from-pakistan", "honeymoon-destinations-from-pakistan", "countries-visa-free-with-us-uk-schengen-visa"]);
  const short = (t: string) => t.replace(/ (from|for) Pakistan.*$/i, "").replace(/ —.*$/, "").replace(/:.*$/, "");
  return (
    <>
      <MenuBehaviour />
      <div className="topbar">
        <div className="wrap">
          <div className="tb-left">
            <OpenStatus />
            <span className="sep" />
            <a href={SITE.mobileHref}><Icon name="phone" size={14} /> {SITE.mobile}</a>
            <a href={SITE.whatsappHref} className="wa-link"><Icon name="chat" size={14} /> WhatsApp</a>
          </div>
          <div className="tb-right">
            <span className="tb-facts"><Icon name="shield" size={14} /> Fixed, published prices <i>•</i> <b>{COUNTRIES.length} destinations covered</b></span>
            <Link href="/tools/profile-assessment" className="tb-pill">Free profile assessment <Icon name="arrow" size={14} /></Link>
            <span className="sep" />
            <span className="tb-social">
              {SOCIAL.map(([n, label, u]) => <a key={n} href={u} target="_blank" rel="noopener" aria-label={label} className={`soc soc-${n}`}><SocialIcon name={n} size={16} /></a>)}
            </span>
          </div>
        </div>
      </div>
      <header className="site">
        <nav className="navbar" aria-label="Main">
          <Link href="/" className="brand" aria-label={`${SITE.name} home`}>
            <LogoImage height={40} priority />
          </Link>

          <ul className="nav-l">
            <li><NavLink href="/"><Icon name="home" size={17} /> Home</NavLink></li>
            <li>
              <details className="dd">
                <summary className="nl"><Icon name="briefcase" size={17} /> Services <Icon name="chevron" size={14} className="chev" /><SectionMark prefixes={["/services"]} /></summary>
                <div className="mega glass mega-2">
                  <div>
                    <h4>Visa & travel services</h4>
                    {SERVICES.map((sv) => {
                      const m = SVC_ICON[sv.slug] ?? ["briefcase", "#3b82f6"];
                      return (
                        <Link key={sv.slug} href={articleHref(sv)} className="mt-item" style={{ ["--tc" as string]: m[1] }}>
                          <span className="mt-ic"><Icon name={m[0]} size={18} /></span>
                          <span><b>{short(sv.h1)}</b><span>{sv.eyebrow}</span></span>
                        </Link>
                      );
                    })}
                  </div>
                  <div className="mega-side">
                    <h4>Pricing</h4>
                    <p className="small">One fixed price per country, from <b>{fmtPKR(PACKAGES.A.from)}</b>. Most visa prices include the embassy fee.</p>
                    <Link href="/pricing" className="btn btn-primary btn-sm">See all prices</Link>
                    <Link href="/services" className="more">All services →</Link>
                    <h4 style={{ marginTop: 16 }}>For travel agents</h4>
                    <Link href="/b2b" className="mt-item" style={{ ["--tc" as string]: "#14b8a6" }}>
                      <span className="mt-ic"><Icon name="users" size={18} /></span>
                      <span><b>B2B visa services</b><span>Islamabad desk for agencies</span></span>
                    </Link>
                  </div>
                </div>
              </details>
            </li>
            <li>
              <details className="dd">
                <summary className="nl"><Icon name="globe" size={17} /> Visas <span className="badge">{COUNTRIES.length}</span><Icon name="chevron" size={14} className="chev" /><SectionMark prefixes={["/countries"]} /></summary>
                <div className="mega glass mega-3">
                  <div>
                    <h4>Most requested</h4>
                    <div className="flags">
                      {popular.slice(0, 12).map((c) => (
                        <Link key={c.slug} href={countryHref(c)}><img src={flagUrl(c.code, 40)} alt="" width={22} height={15} loading="lazy" />{c.name.replace(/ \(.*\)/, "")}</Link>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4>By region</h4>
                    {regionHubs.map((h) => <Link key={h.slug} href={articleHref(h)}>{short(h.h1)}</Link>)}
                  </div>
                  <div>
                    <h4>By visa type</h4>
                    {typeHubs.map((h) => <Link key={h.slug} href={articleHref(h)}>{short(h.h1)}</Link>)}
                    <Link href="/countries" className="more">All {COUNTRIES.length} countries →</Link>
                  </div>
                </div>
              </details>
            </li>
            <li>
              <details className="dd">
                <summary className="nl"><Icon name="tool" size={17} /> Tools <span className="badge amber">{TOOLS.length}</span><Icon name="chevron" size={14} className="chev" /><SectionMark prefixes={["/tools", "/passport-index", "/official-links"]} /></summary>
                <div className="mega glass mega-tools">
                  <div className="mega-tools-head">
                    <h4>Free visa tools & data</h4>
                    <Link href="/tools" className="more">All {TOOLS.length} tools →</Link>
                  </div>
                  <div className="mt-grid">
                    {TOOLS.map((t) => (
                      <Link key={t.href} href={t.href} className="mt-item" style={{ ["--tc" as string]: t.color }}>
                        <span className="mt-ic"><Icon name={t.icon} size={18} /></span>
                        <span><b>{t.name}</b><span>{t.blurb}</span></span>
                      </Link>
                    ))}
                  </div>
                </div>
              </details>
            </li>
          </ul>

          <Link href="/" className="emblem" aria-label="Home"><LogoIcon size={46} /></Link>

          <ul className="nav-r">
            <li><NavLink href="/b2b"><Icon name="layers" size={17} /> White label</NavLink></li>
            <li><NavLink href="/blog"><Icon name="book" size={17} /> Blog</NavLink></li>
            <li><NavLink href="/about"><Icon name="users" size={17} /> About</NavLink></li>
            <li><NavLink href="/contact"><Icon name="mail" size={17} /> Contact</NavLink></li>
          </ul>

          <div className="nav-actions">
            <SearchPalette />
            <ThemeToggle />
            <a className="btn btn-apply" href={`${SITE.whatsappHref}?text=${encodeURIComponent("Hi, I want to apply for a visit visa.")}`}>Apply now <Icon name="arrow" size={16} /></a>
            <details className="burger">
              <summary aria-label="Open menu" className="icon-btn"><Icon name="menu" /></summary>
              <div className="panel glass">
                <Link href="/">Home</Link>
                <Link href="/countries">All {COUNTRIES.length} countries</Link>
                {popular.slice(0, 6).map((c) => <Link key={c.slug} href={countryHref(c)}>{c.name} visa</Link>)}
                <Link href="/services">Services</Link>
                <Link href="/tools">Free tools</Link>
                <Link href="/b2b">White label (B2B)</Link>
                <Link href="/blog">Blog</Link>
                <Link href="/pricing">Pricing</Link>
                <Link href="/about">About</Link>
                <Link href="/contact">Contact</Link>
                <a className="btn btn-wa" href={SITE.whatsappHref}>WhatsApp {SITE.whatsapp}</a>
              </div>
            </details>
          </div>
        </nav>
      </header>
    </>
  );
}

export function Footer() {
  const drop = ["malaysia", "indonesia", "vietnam", "singapore"].map((x) => COUNTRIES.find((c) => c.slug === x)!).filter(Boolean);
  return (
    <footer className="site ft">
      <div className="wrap">
        {/* 1. closing call to action */}
        <div className="ft-cta">
          <div>
            <span className="ft-kicker">Ready when you are</span>
            <h2 className="ft-display">Your next visa stamp starts <em>right here.</em></h2>
            <p>Send your passport's first page on WhatsApp and get a personal checklist and a fixed quote, usually the same working day.</p>
          </div>
          <div className="ft-cta-btns">
            <a className="btn btn-wa" href={SITE.whatsappHref}><Icon name="chat" size={18} /> WhatsApp {SITE.whatsapp}</a>
            <a className="btn btn-ghost" href={SITE.phoneHref}><Icon name="phone" size={18} /> Call {SITE.phone}</a>
          </div>
        </div>

        {/* 2. trust strip */}
        <ul className="ft-trust">
          <li><b>{COUNTRIES.length}</b><span>destinations covered</span></li>
          <li><b>{fmtPKR(PACKAGES.A.from)}</b><span>fixed visa prices from</span></li>
          <li><b>Authorised</b><span>drop box: {drop.map((c) => c.name.replace(/ \(.*\)/, "")).join(", ")}</span></li>
          <li><b>Mon–Sat</b><span>{SITE.hours.replace(/^Mon\s*[–-]\s*Sat\s*·?\s*/, "")}</span></li>
        </ul>

        {/* 3. link columns */}
        <div className="ft-grid">
          <div className="ft-brand">
            <Link href="/" className="logo" aria-label={`${SITE.name} home`}><LogoImage height={52} /></Link>
            <p className="ft-tagline"><em>Honest</em> visit-visa advice for Pakistani passport holders, from one office in Blue Area, Islamabad.</p>
            <ul className="ft-contact">
              <li><Icon name="pin" size={16} /><span>{SITE.address.street}, {SITE.address.city} {SITE.address.postal}</span></li>
              <li><Icon name="phone" size={16} /><a href={SITE.phoneHref}>{SITE.phone}</a></li>
              <li><Icon name="chat" size={16} /><a href={SITE.whatsappHref}>{SITE.whatsapp}</a></li>
              <li><Icon name="mail" size={16} /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            </ul>
            <div className="ft-social">
              {SOCIAL.map(([n, label, u]) => <a key={n} href={u} target="_blank" rel="noopener" aria-label={label} title={label} className={`soc soc-${n}`}><SocialIcon name={n} size={21} /></a>)}
            </div>
          </div>
          <div>
            <h2 className="ft-h">Popular <em>visas</em></h2>
            <ul className="ft-flags">
              {popular.slice(0, 8).map((c) => (
                <li key={c.slug}><Link href={countryHref(c)}><img src={flagUrl(c.code, 40)} alt="" width={18} height={13} loading="lazy" />{c.name.replace(/ \(.*\)/, "")}</Link></li>
              ))}
              <li><Link href="/countries" className="ft-all">All {COUNTRIES.length} countries →</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="ft-h">Explore <em>&amp; tools</em></h2>
            <ul>
              {HUBS.slice(0, 5).map((h) => <li key={h.slug}><Link href={articleHref(h)}>{h.h1.replace(/\s*[:—(].*$/, "").replace(/ for Pakistani.*$/i, "")}</Link></li>)}
              <li><Link href="/consultants">Consultants by country</Link></li>
              <li><Link href="/requirements">Requirements by country</Link></li>
              <li><Link href="/tools">Free visa tools</Link></li>
              <li><Link href="/passport-index">Passport index</Link></li>
              <li><Link href="/official-links">Official portals</Link></li>
              <li><Link href="/visa-trends-report">Visa report 2026-27</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="ft-h">The <em>company</em></h2>
            <ul>
              <li><Link href="/about">About us</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/blog">Blog &amp; guides</Link></li>
              <li><Link href="/pricing">Pricing</Link></li>
              <li><Link href="/locations">Locations</Link></li>
              <li><Link href="/faq">FAQs</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/visit-us">Visit our office</Link></li>
              <li><Link href="/b2b">B2B for travel agents</Link></li>
              <li><Link href="/editorial-policy">Editorial policy</Link></li>
              <li><Link href="/sources">Sources</Link></li>
            </ul>
          </div>
        </div>

        {/* 4. find us: map + address */}
        <div className="ft-visit">
          <MapEmbed height={230} />
          <div className="ft-visit-txt">
            <span className="ft-h">Find <em>our office</em></span>
            <p><Icon name="pin" size={16} /> {SITE.address.street}, {SITE.address.city} {SITE.address.postal}</p>
            <p><Icon name="clock" size={16} /> {SITE.hours}</p>
            <div className="ft-visit-btns">
              <Link className="btn btn-ghost" href="/visit-us">Visit us &amp; directions</Link>
              <a className="btn btn-ghost" href={SITE.gbp.url} target="_blank" rel="noopener">{GBP_RATING ? `★ ${GBP_RATING.rating} on Google · ${GBP_RATING.count} reviews` : "Our Google reviews"} ↗</a>
            </div>
          </div>
        </div>

        {/* 5. sister websites */}
        <div className="ft-network">
          <span className="ft-h">Our family of <em>websites</em></span>
          <div>
            {NETWORK.map((n) => (
              <a key={n.url} href={n.url} target="_blank" rel="noopener">
                <b>{n.label} <span aria-hidden>↗</span></b>
                <small>{n.blurb}</small>
              </a>
            ))}
          </div>
        </div>

        {/* 5. legal bar */}
        <div className="ft-bottom">
          <p>© {new Date().getFullYear()} {SITE.name}. A private consultancy, not a government body. Visa decisions are made solely by embassies and immigration authorities. Official fees approximate, last checked {SITE.feesCheckedOn}.</p>
          <nav aria-label="Legal">
            <Link href="/privacy-policy">Privacy</Link>
            <Link href="/terms-and-conditions">Terms</Link>
            <Link href="/disclaimer">Disclaimer</Link>
            <Link href="/our-websites">Our websites</Link>
          </nav>
          <p className="ft-credit">Created by <a href="https://www.datax.pk" target="_blank" rel="noopener">www.datax.pk</a></p>
        </div>
      </div>
      <a className="fab" href={SITE.whatsappHref} aria-label="Chat on WhatsApp"><svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><path fill="#fff" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6a10.6 10.6 0 0 1-5.4-1.5l-.4-.2-3.9 1 1-3.8-.2-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.7c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.8.9 3.9.8a3.3 3.3 0 0 0 2.1-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.3-.3-.6-.4z"/></svg></a>
    </footer>
  );
}

export function Crumbs({ items }: { items: { name: string; href?: string }[] }) {
  const all = [{ name: "Home", href: "/" }, ...items];
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        {all.map((c, i) => (
          <span key={i}>
            {c.href && i < all.length - 1 ? <Link href={c.href}>{c.name}</Link> : <span>{c.name}</span>}
            {i < all.length - 1 && <span aria-hidden> / </span>}
          </span>
        ))}
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, ...(c.href ? { item: SITE.url + c.href } : {}) })), // current page: no item (Google then uses the page URL)
        }}
      />
    </>
  );
}

export function FaqList({ faqs, title = "Frequently asked questions" }: { faqs: QA[]; title?: string }) {
  return (
    <section id="faq" className="mt0" style={{ paddingTop: 10 }}>
      <h2>{title}</h2>
      <p className="muted small">{faqs.length} questions answered</p>
      <div className="faq">
        {faqs.map((f, i) => (
          <details key={i} open={i === 0}>
            <summary>{f.q}</summary>
            <div className="ans">{f.a}</div>
          </details>
        ))}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </section>
  );
}

export function CountryCard({ c }: { c: Country }) {
  return (
    <Link href={countryHref(c)} className="ccard glass">
      <div className="top">
        <img className="flag" src={flagUrl(c.code)} alt={`${c.name} flag`} loading="lazy" width={40} height={28} />
        <div>
          <b>{c.name}</b>
          <div className="muted small">{c.processing.split(/[(·—;]/)[0].trim()}</div>
        </div>
      </div>
      <div className="meta">
        <span className={`tag t-${c.route}`}>{ROUTE_SHORT[c.route]}</span>
        <span className="tag">{shortStay(c.stay)}</span>
      </div>
      <div className="fee">Official fee: {feeText(c.fee)}</div>
    </Link>
  );
}

export function Prices({ name, p }: { name: string; p: Price }) {
  const d = p.detail;
  const facts = [["Processing", d?.processing], ["Validity", d?.validity], ["Stay", d?.stay]].filter((x) => x[1]) as [string, string][];
  return (
    <div className="price-one glass">
      <div className="po-head">
        <div>
          <span className="tag">{priceKind(p)}</span>
          <div className="amt">{priceText(p)}</div>
          <div className="muted small">{priceNote(p)}</div>
        </div>
        <a className="btn btn-primary" href={`${SITE.whatsappHref}?text=${encodeURIComponent(`Hi, I want a ${name} visa (${priceText(p)}).`)}`}>Start my {name} visa</a>
      </div>
      {p.options && (
        <div className="tbl-wrap"><table className="tbl">
          <thead><tr><th>{name} visa option</th><th>Price</th></tr></thead>
          <tbody>{p.options.map((o) => (
            <tr key={o.name}><td>{o.name}</td><td>{o.pkr ? fmtPKR(o.pkr) : o.usd ? `USD ${o.usd}` : o.note}</td></tr>
          ))}</tbody>
        </table></div>
      )}
      {facts.length > 0 && <div className="po-facts">{facts.map(([k, v]) => <div key={k}><small>{k}</small><b>{v}</b></div>)}</div>}
      <div className="po-cols">
        <div>
          <h3>What the price includes</h3>
          <ul className="po-list">{INCLUDES[p.kind].map((f) => <li key={f}>{f}</li>)}</ul>
          {d?.notes?.map((n) => <p key={n} className="small mb0">{n}</p>)}
        </div>
        {d?.docs && (
          <div>
            <h3>Documents we need from you</h3>
            <ul className="po-list">{d.docs.map((f) => <li key={f}>{f}</li>)}</ul>
            {d.business && <><b className="small">Business owners, also:</b><ul className="po-list">{d.business.map((f) => <li key={f}>{f}</li>)}</ul></>}
            {d.job && <><b className="small">Employed, also:</b><ul className="po-list">{d.job.map((f) => <li key={f}>{f}</li>)}</ul></>}
          </div>
        )}
      </div>
      {p.options?.some((o) => o.usd) && <p className="small muted mb0">USD prices are paid in PKR at the day's rate.</p>}
    </div>
  );
}

const CTA_TEXTS = [
  "Send a photo of your passport's first page and your travel dates on WhatsApp. We reply with a checklist made for your profile and an exact written quote.",
  "Tell us where and when you want to travel. Within the hour you'll have a document list, the official fee and our fixed price — in writing.",
  "Not sure which visa or country fits? Share your plans on WhatsApp and a consultant will map out the simplest route for your passport.",
  "Already refused once? Send us the refusal letter — we'll tell you honestly whether a re-application can succeed, and what would change.",
];
const CTA_TITLES = ["Get your personal checklist in 10 minutes", "Talk to a visa consultant today", "Plan your trip with people who file visas daily", "Let's get your file right the first time"];

export function CtaBand({ title, text, seed = "" }: { title?: string; text?: string; seed?: string }) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  title = title ?? CTA_TITLES[h % CTA_TITLES.length];
  text = text ?? CTA_TEXTS[(h >> 3) % CTA_TEXTS.length];
  return (
    <section>
      <div className="wrap">
        <div className="cta-band glass">
          <div>
            <h2>{title}</h2>
            <p className="mb0">{text}</p>
          </div>
          <div className="btn-row" style={{ justifyContent: "flex-end" }}>
            <a className="btn btn-wa" href={SITE.whatsappHref}>WhatsApp {SITE.whatsapp}</a>
            <a className="btn btn-ghost" href={SITE.phoneHref}>Call {SITE.phone}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionBlock({ s }: { s: import("@/lib/pages").Section }) {
  return (
    <div className="block glass" id={s.id}>
      <h2 className="mt0">{s.h}</h2>
      {s.p?.map((t, i) => <p key={i}>{t}</p>)}
      {s.list && <ul>{s.list.map((t) => <li key={t}>{t}</li>)}</ul>}
      {s.steps && (
        <div className="steps">
          {s.steps.map((st) => (
            <div className="step" key={st.t}><b>{st.t}</b><span>{st.d}</span></div>
          ))}
        </div>
      )}
      {s.table && (
        <div className="tbl-wrap">
          <table className="tbl">
            <thead><tr>{s.table.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>{s.table.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export function ContactCard() {
  return (
    <div className="glass card">
      <h3>Talk to a consultant</h3>
      <dl className="kv">
        <dt>WhatsApp</dt><dd><a href={SITE.whatsappHref}>{SITE.whatsapp}</a></dd>
        <dt>Phone</dt><dd><a href={SITE.phoneHref}>{SITE.phone}</a></dd>
        <dt>Mobile</dt><dd><a href={SITE.mobileHref}>{SITE.mobile}</a> (call)</dd>
        <dt>Email</dt><dd><a href={`mailto:${SITE.email}`}>{SITE.email}</a></dd>
        <dt>Office</dt><dd>{SITE.address.street}, {SITE.address.city}</dd>
        <dt>Hours</dt><dd>{SITE.hours}</dd>
      </dl>
      <div className="btn-row" style={{ marginTop: 14 }}>
        <a className="btn btn-wa" href={SITE.whatsappHref}>WhatsApp us</a>
      </div>
    </div>
  );
}

export function NetworkCard() {
  return (
    <div className="glass card">
      <h3>Also from our team</h3>
      {NETWORK.map((n) => (
        <p key={n.url} className="small" style={{ marginBottom: 8 }}>
          <a href={n.url} target="_blank" rel="noopener"><b>{n.label}</b></a> — {n.blurb}
        </p>
      ))}
    </div>
  );
}

/** Lowest and highest published price, e.g. "PKR 4,500 - PKR 130,000". */
function priceRange() {
  const p = COUNTRIES.filter((c) => !c.advisory).map((c) => priceFor(c).pkr);
  return `${fmtPKR(Math.min(...p))} - ${fmtPKR(Math.max(...p))}`;
}

export function businessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["TravelAgency", "LocalBusiness"],
    "@id": `${SITE.url}/#business`,
    name: SITE.name,
    alternateName: "VisaConsultancy.pk",
    url: SITE.url,
    logo: { "@type": "ImageObject", url: `${SITE.url}/logo.png`, width: 738, height: 306 },
    image: `${SITE.url}/og-default.png`,
    description: "Visit-visa consultancy in Blue Area, Islamabad for Pakistani passport holders: requirements, official fees, document checks and appointments for 192 destinations.",
    telephone: SITE.phoneHref.replace("tel:", ""), // international format
    email: SITE.email,
    priceRange: priceRange(),
    currenciesAccepted: "PKR",
    paymentAccepted: "Cash, Bank transfer",
    contactPoint: [{ "@type": "ContactPoint", telephone: SITE.whatsapp, contactType: "customer service", availableLanguage: ["English", "Urdu"], areaServed: "PK" }],
    knowsAbout: ["Visit visas for Pakistani citizens", "Schengen visa", "UK Standard Visitor visa", "US B1/B2 visa", "eVisa applications", "Visa refusal review"],
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postal,
      addressCountry: SITE.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    openingHours: "Mo-Sa 10:00-19:00",
    sameAs: [...Object.values(SITE.socials), ...NETWORK.map((n) => n.url)],
    areaServed: { "@type": "Country", name: "Pakistan" },
  };
}
