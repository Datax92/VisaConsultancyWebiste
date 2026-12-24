import { Reviews } from "@/components/Reviews";
import { seoTitle, seoDescription, ogFor, twFor } from "@/lib/seo";
import Link from "next/link";
import { countryHref, articleHref } from "@/lib/routes";
import { COUNTRIES, pageSlug, REGION_LABEL, Region } from "@/lib/countries";
import { HUBS, GUIDES, SERVICES } from "@/lib/pages";
import { pickBank, QA } from "@/lib/faqs";
import { SITE, DROPBOX, dropboxList } from "@/lib/site";
import { CountryCard, FaqList, CtaBand, JsonLd } from "@/components/ui";
import { HeroVisual } from "@/components/HeroVisual";
import { QuickEnquiry } from "@/components/QuickEnquiry";
import { SCHENGEN_PK_2025, SCHENGEN_PK_TOTAL } from "@/lib/europe";
import { Icon } from "@/components/Icon";
import { priceFor, priceText, priceNote } from "@/lib/prices";

/** Trim long H1s to the topic so every card row reads at the same length. */
const shortTitle = (t: string) => t.replace(/\s*[:—(].*$/, "").replace(/ for Pakistani.*$/i, "").trim();

export const metadata = {
  title: seoTitle("Best Visa Agents in Pakistan for Europe, Schengen & Asia — Fees & Documents | VisaConsultancy.pk"),
  description: seoDescription("Visa agents in Islamabad for Europe, Schengen and Asia: France, Italy, Germany, Spain, the UK, Malaysia, Thailand, Singapore and more. Authorised drop box for Malaysia, Thailand, Indonesia, Vietnam and Singapore. Fixed prices, WhatsApp support."),
  alternates: { canonical: "/" },
  openGraph: ogFor("/"),
  twitter: twFor(),
};


const homeFaqs: QA[] = [
  { q: "Which Schengen country is easiest for Pakistanis?", a: `By the EU's own 2025 figures for consulates in Pakistan, Germany refused ${SCHENGEN_PK_2025.germany.refusal}% of applications against an average of ${SCHENGEN_PK_TOTAL.refusal}%. But you must apply to the country where you spend the most nights, so the right file matters more than the "easiest" embassy.` },
  { q: "Which countries can Pakistanis visit most easily?", a: "Countries with online visas or arrival visas — Azerbaijan, Malaysia, Sri Lanka, Uzbekistan, the Maldives, Nepal and Qatar — are the simplest. See our easiest-visa list." },
  { q: "How much does Visa Consultancy charge?", a: `One fixed price per country, with no packages. Visa prices include the embassy fee and our processing fee: Thailand ${priceText(priceFor({ slug: "thailand", tier: "A" }))}, Malaysia ${priceText(priceFor({ slug: "malaysia", tier: "A" }))}, Vietnam ${priceText(priceFor({ slug: "vietnam", tier: "A" }))}. Schengen, UK, USA and Canada files are file-processing prices, and the embassy fee is paid separately. Every country page shows its price.` },
  { q: "Are your official fees accurate?", a: `They're checked regularly (last: ${SITE.feesCheckedOn}) but embassies change them without notice. Every country page links the official portal so you can confirm.` },
  { q: "Where is your office?", a: `${SITE.address.street}, ${SITE.address.city}. We also serve clients across Pakistan on WhatsApp.` },
  ...pickBank(["general", "agency", "money", "travel"], 22),
];


export default function Home() {
  const popular = COUNTRIES.filter((c) => c.popular);
  const regions = Object.entries(REGION_LABEL) as [Region, string][];
  const bySlug = (s: string) => COUNTRIES.find((c) => c.slug === s);
  const ranked = Object.entries(SCHENGEN_PK_2025)
    .sort((a, b) => b[1].applications - a[1].applications)
    .flatMap(([s, v]) => { const c = bySlug(s); return c ? [{ c, ...v }] : []; });
  const schengen = COUNTRIES.filter((c) => c.region === "schengen" && !c.advisory).sort((a, b) => a.name.localeCompare(b.name));
  const uk = COUNTRIES.find((c) => c.code === "gb");
  const chips = ["france", "italy", "germany", "spain", "united-kingdom", "malaysia", "thailand", "singapore", "japan"].map(bySlug).filter((c) => c !== undefined);
  const authorised = DROPBOX.countries.map(bySlug).filter((c) => c !== undefined);
  const europeOpts = ["Schengen (not sure which country)", ...schengen.map((c) => c.name), ...(uk ? [uk.name] : [])];
  const otherOpts = popular.filter((c) => c.region !== "schengen" && c !== uk).map((c) => c.name).concat("Somewhere else");
  return (
    <>
      <section className="hero hero-home hero-travel">
        <div className="hero-sky" aria-hidden="true" />
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <span className="hero-eyebrow"><i aria-hidden /> Europe, Schengen &amp; Asia specialists · Blue Area, Islamabad</span>
            <h1 className="h-xl">Best Visa Agents in Pakistan for <span className="hl">Europe, Schengen &amp; Asia</span></h1>
            <div className="hero-auth">
              <span className="ha-seal" aria-hidden="true">✓</span>
              <span className="ha-text"><b>Authorised drop box</b> through our sister company {DROPBOX.company}</span>
              <span className="ha-flags">
                {authorised.map((c) => (
                  <Link key={c.slug} href={countryHref(c)} title={`${c.name} visit visa`}>
                    <img src={`/flags/w40/${c.code}.png`} alt="" width={20} height={14} loading="lazy" />{c.name.replace(/ \(.*\)/, "")}
                  </Link>
                ))}
              </span>
            </div>
            <p className="lead">
              France, Italy, Germany, Spain and all 29 Schengen states, the UK, and Asia&apos;s favourites: Malaysia, Thailand, Singapore, Indonesia, Vietnam, Japan and China, plus {COUNTRIES.length - 40}+ more destinations. We check your bank statement and documents, review your cover letter, make genuine flight and hotel reservations and book your appointment, at a fixed, published price.
            </p>
            <div className="hero-cta">
              <Link className="cta-main" href="/schengen-visa-from-pakistan">
                <span>Start my Schengen visa</span>
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </Link>
              <a className="cta-wa" href={SITE.whatsappHref}>
                <svg viewBox="0 0 32 32" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6a10.6 10.6 0 0 1-5.4-1.5l-.4-.2-3.9 1 1-3.8-.2-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.7c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.8.9 3.9.8a3.3 3.3 0 0 0 2.1-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.3-.3-.6-.4z" /></svg>
                <span>WhatsApp<span className="hide-sm"> a consultant</span></span>
              </a>
              <Link className="cta-soft" href="/tools/visa-checker">Check any country</Link>
            </div>
            <div className="dest-chips" aria-label="Popular destinations in Europe and Asia">
              {chips.map((c) => (
                <Link key={c.slug} className="dest-chip" href={countryHref(c)}>
                  <img src={`/flags/w40/${c.code}.png`} alt="" width={20} height={14} loading="lazy" />
                  {c.code === "gb" ? "UK" : c.name}
                </Link>
              ))}
              <Link className="dest-chip dest-all" href="/countries">All {COUNTRIES.length} →</Link>
            </div>
            <div className="feat-row">
              <div className="feat glass"><span className="fi"><Icon name="users" /></span><span><b>One consultant, start to finish</b><small>The same person checks, files and follows up</small></span></div>
              <div className="feat glass"><span className="fi"><Icon name="shield" /></span><span><b>Verifiable bookings</b><small>Real, cancellable flight and hotel reservations</small></span></div>
              <div className="feat glass"><span className="fi"><Icon name="briefcase" /></span><span><b>Fixed, published prices</b><small>One price per country · embassy fee included for most visas</small></span></div>
            </div>
          </div>
          <div className="hero-art">
            <HeroVisual />
          </div>
        </div>
        <svg className="skyline" viewBox="0 0 1440 140" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <path className="sk-alps" d="M0 140V96l70-30 60 26 90-52 80 46 70-28 90 40 110-58 90 44 70-22 100 38 90-36 80 30 110-50 90 40 80-24 90 34 60-16v120z" />
          <g className="sk-city">
            <path d="M0 140v-18h1440v18z" />
            <path d="M150 140l14-64h-8l10-8 6-46h4l6 46 10 8h-8l14 64h-12q-12-34-24 0z" />
            <path d="M300 140V58h22v82zM296 58l15-28 15 28zM304 70a7 7 0 1 0 14 0a7 7 0 1 0-14 0z" />
            <path fillRule="evenodd" d="M430 140V92q90-22 180 0v48zM446 140v-14a7 7 0 0 1 14 0v14zm24 0v-14a7 7 0 0 1 14 0v14zm24 0v-14a7 7 0 0 1 14 0v14zm24 0v-14a7 7 0 0 1 14 0v14zm24 0v-14a7 7 0 0 1 14 0v14zm24 0v-14a7 7 0 0 1 14 0v14zM446 116v-8a7 7 0 0 1 14 0v8zm24 0v-8a7 7 0 0 1 14 0v8zm24 0v-8a7 7 0 0 1 14 0v8zm24 0v-8a7 7 0 0 1 14 0v8zm24 0v-8a7 7 0 0 1 14 0v8zm24 0v-8a7 7 0 0 1 14 0v8z" />
            <path d="M700 140l10-86h20l-6 86z" transform="rotate(5 715 140)" />
            <path d="M840 140l8-58h20l8 58zM858 82l-26-26 4-4 22 22 22-22 4 4-22 22 22 22-4 4-22-22-22 22-4-4z" />
            <path d="M960 140V84h150v56h-12V96h-14v44h-14V96h-14v44h-14V96h-14v44h-14V96h-14v44h-14V96h-14v44h-14V96zM954 84h162v-10H954zM1010 74h50v-14h-50z" />
            <path d="M1200 140v-30q40-50 80 0v30zM1236 64h8v18h-8zM1180 140v-22h120v22z" />
            <path d="M1340 140V70l18-14 18 14v70zM1352 56l6-26 6 26z" />
          </g>
        </svg>
      </section>

      <section className="sec-tight">
        <div className="wrap stats">
          <div className="stat glass"><b className="grad">29</b><span className="muted small">Schengen states we file for</span></div>
          <div className="stat glass"><b className="grad">{SCHENGEN_PK_TOTAL.refusal}%</b><span className="muted small">Schengen refusal rate in Pakistan, 2025</span></div>
          <div className="stat glass"><b className="grad">{COUNTRIES.length}</b><span className="muted small">country visa guides</span></div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <span className="eyebrow">Europe first</span>
          <h2>Schengen visas we file every week</h2>
          <p className="muted">Refusal rates are the European Commission&apos;s own 2025 figures for consulates in Pakistan. Nearly half of all files were refused, which is why we check every document before it reaches the embassy.</p>
          <div className="eu-grid">
            {ranked.slice(0, 8).map(({ c, refusal, applications }) => (
              <Link key={c.slug} href={countryHref(c)} className="eu-card glass">
                <div className="eu-top">
                  <img src={`/flags/w80/${c.code}.png`} alt="" width={40} height={28} loading="lazy" />
                  <div><b>{c.name}</b><small>{applications.toLocaleString("en-US")} applications</small></div>
                </div>
                <div className="eu-bar" aria-hidden="true"><span style={{ width: `${100 - refusal}%` }} /></div>
                <div className="eu-meta"><span>Approved ≈ {Math.round(100 - refusal)}%</span><span>Processing {c.processing}</span></div>
              </Link>
            ))}
          </div>
          <div className="btn-row" style={{ marginTop: 18 }}>
            <Link className="btn btn-primary" href="/schengen-visa-from-pakistan">Schengen visa guide</Link>
            <Link className="btn btn-ghost" href="/blog/schengen-visa-success-rate-pakistan">All 16 countries&apos; 2025 data</Link>
            <Link className="btn btn-ghost" href="/uk-and-non-schengen-europe-visa">UK &amp; non-Schengen Europe</Link>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="qe-band glass">
            <div>
              <span className="eyebrow">Two-minute start</span>
              <h2 className="mt0">Tell us where you&apos;re going. We&apos;ll take it from there.</h2>
              <p className="muted mb0">Just your name and destination. A consultant replies on WhatsApp with the documents your profile needs and our fixed price.</p>
            </div>
            <QuickEnquiry whatsapp={SITE.whatsappHref} europe={europeOpts} other={otherOpts} />
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <h2>Most-requested visit visas</h2>
          <p className="muted">What Pakistanis search for most, each with fees, documents and 20+ FAQs.</p>
          <div className="grid g4">{popular.map((c) => <CountryCard key={c.slug} c={c} />)}</div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="dropbox-strip glass">
            <div className="db-head">
              <span className="db-seal" aria-hidden="true">✓</span>
              <div>
                <span className="eyebrow" style={{ marginBottom: 4 }}>Authorised drop box</span>
                <h2 className="mt0" style={{ margin: 0 }}>{dropboxList("&")} visas through an authorised channel</h2>
                <p className="muted mb0">Our sister company <a href={DROPBOX.url} target="_blank" rel="noopener">{DROPBOX.company}</a> is an authorised visa drop box for these destinations, so your file goes straight into the official channel.</p>
              </div>
            </div>
            <div className="db-flags">
              {DROPBOX.countries.map((s) => COUNTRIES.find((c) => c.slug === s)!).map((c) => (
                <Link key={c.slug} href={countryHref(c)} className="db-flag">
                  <img src={`/flags/w80/${c.code}.png`} alt="" width={36} height={26} loading="lazy" />
                  <span>{c.name.replace(/ \(.*\)/, "")} visit visa</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <h2>Explore by region</h2>
          <div className="grid g3">
            {regions.map(([r, label]) => {
              const list = COUNTRIES.filter((c) => c.region === r);
              return (
                <div key={r} className="glass card eq-card">
                  <div className="eq-head"><h3 className="mt0">{label}</h3><span className="badge">{list.length}</span></div>
                  <ul className="flag-list">
                    {list.slice(0, 6).map((c) => (
                      <li key={c.slug}><Link href={countryHref(c)}><img src={`/flags/w40/${c.code}.png`} alt="" width={20} height={14} loading="lazy" /><span>{c.name}</span></Link></li>
                    ))}
                  </ul>
                  <Link className="eq-more" href="/countries">All {list.length} {label} countries →</Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <h2>How it works</h2>
          <div className="steps">
            <div className="step glass"><b>Send your passport page</b><span>On WhatsApp, with your travel dates.</span></div>
            <div className="step glass"><b>Get a personal checklist</b><span>Built for your job, funds and travel history.</span></div>
            <div className="step glass"><b>We check and prepare</b><span>Document check, forms, genuine bookings, appointment.</span></div>
            <div className="step glass"><b>Submit & travel</b><span>Tracked to the decision, then tickets and insurance.</span></div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <h2>Transparent pricing</h2>
          <p className="muted">One fixed price per country, with no packages. For most visa countries the price already includes the embassy fee and our processing fee.</p>
          <div className="grid g4">
            {["thailand", "malaysia", "singapore", "vietnam", "indonesia", "azerbaijan", "united-kingdom", "germany"].map((s) => COUNTRIES.find((c) => c.slug === s)!).map((c) => { const p = priceFor(c); return (
              <Link key={c.slug} href={countryHref(c)} className="glass card eq-card">
                <span className="tag" style={{ alignSelf: "flex-start" }}>{c.name}</span>
                <h3 style={{ marginTop: 10 }}>{priceText(p)}</h3>
                <p className="small mb0">{priceNote(p)}.</p>
              </Link>
            ); })}
          </div>
          <p style={{ marginTop: 14 }}><Link href="/pricing">See full pricing →</Link></p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <h2>Guides, services and destination hubs</h2>
          <p className="muted">Start with the topic you need. Every page has fees, documents and 20+ answered questions.</p>
          <div className="grid g3">
            {[
              { title: "Destination hubs", icon: "globe", items: HUBS, all: "/countries", allLabel: `All ${HUBS.length} hubs & ${COUNTRIES.length} countries` },
              { title: "Visa guides", icon: "book", items: GUIDES, all: "/blog", allLabel: `All ${GUIDES.length} guides` },
              { title: "Our services", icon: "briefcase", items: SERVICES, all: "/services", allLabel: `All ${SERVICES.length} services` },
            ].map((col) => (
              <div key={col.title} className="glass card eq-card">
                <div className="eq-head">
                  <span className="eq-icon"><Icon name={col.icon} size={18} /></span>
                  <h3 className="mt0">{col.title}</h3>
                  <span className="badge">{col.items.length}</span>
                </div>
                <ul className="eq-list">
                  {col.items.slice(0, 6).map((a) => (
                    <li key={a.slug}>
                      <Link href={articleHref(a)}>
                        <b>{shortTitle(a.h1)}</b>
                        <span>{a.description}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link className="eq-more" href={col.all}>{col.allLabel} →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap" style={{ maxWidth: 900 }}>
          <FaqList faqs={homeFaqs} />
        </div>
      </section>

      <section>
        <div className="wrap"><Reviews /></div>
      </section>

      <CtaBand />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", name: "Visit visa guides for Pakistani citizens", itemListElement: COUNTRIES.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE.url}${countryHref(c)}`, name: c.region === "schengen" ? `${c.name} visa` : `${c.name} visit visa` })) }} />
    </>
  );
}
