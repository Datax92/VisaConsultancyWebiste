import { Reviews } from "@/components/Reviews";
import { seoTitle, seoDescription, ogFor, twFor } from "@/lib/seo";
import Link from "next/link";
import { countryHref, articleHref } from "@/lib/routes";
import { COUNTRIES, pageSlug, REGION_LABEL, Region } from "@/lib/countries";
import { HUBS, GUIDES, SERVICES } from "@/lib/pages";
import { pickBank, QA } from "@/lib/faqs";
import { SITE, PACKAGES, fmtPKR, NETWORK, DROPBOX } from "@/lib/site";
import { CountryCard, FaqList, CtaBand, JsonLd } from "@/components/ui";
import { Earth } from "@/components/Earth";
import { Icon } from "@/components/Icon";

/** Trim long H1s to the topic so every card row reads at the same length. */
const shortTitle = (t: string) => t.replace(/\s*[:—(].*$/, "").replace(/ for Pakistani.*$/i, "").trim();

export const metadata = {
  title: seoTitle("Visit Visa Consultants in Pakistan — 192 Countries, Fees & Documents | VisaConsultants.pk"),
  description: seoDescription("Visit visa consultants in Islamabad for Pakistani passport holders: 192 country guides with official fees, documents and processing times, fixed service packages and WhatsApp support from Islamabad."),
  alternates: { canonical: "/" },
  openGraph: ogFor("/"),
  twitter: twFor(),
};


const homeFaqs: QA[] = [
  { q: "Which countries can Pakistanis visit most easily?", a: "Countries with online visas or arrival visas — Azerbaijan, Malaysia, Sri Lanka, Uzbekistan, the Maldives, Nepal and Qatar — are the simplest. See our easiest-visa list." },
  { q: "How much does Visa Consultants charge?", a: `Our service starts at ${fmtPKR(PACKAGES.A.basic)} for eVisa countries and goes up to ${fmtPKR(PACKAGES.D.premium)} for a full USA/Canada/Australia premium file. Official fees are always separate.` },
  { q: "Are your official fees accurate?", a: `They're checked regularly (last: ${SITE.feesCheckedOn}) but embassies change them without notice. Every country page links the official portal so you can confirm.` },
  { q: "Where is your office?", a: `${SITE.address.street}, ${SITE.address.city}. We also serve clients across Pakistan on WhatsApp.` },
  ...pickBank(["general", "agency", "money", "travel"], 22),
];

const VS: [string, string, string, string][] = [
  ["Price before you start", "Fixed and published on every country page", "Official fee only", "Quoted on WhatsApp, often changes"],
  ["Official fee shown separately", "Yes, in local currency and PKR", "Yes", "Usually bundled into one figure"],
  ["Document review", "Every page checked against the embassy list", "Your own judgement", "Varies"],
  ["Bank statement and cover letter advice", "Included, specific to your profile", "Online guides", "Sometimes"],
  ["Appointment booking", "Booked and tracked for you", "You watch for slots", "Usually included"],
  ["Honest refusal-risk check", "Free profile assessment before you pay", "No", "Rarely: most promise approval"],
  ["Fake documents or guaranteed visas", "Never", "Not applicable", "A common red flag"],
];

export default function Home() {
  const popular = COUNTRIES.filter((c) => c.popular);
  const regions = Object.entries(REGION_LABEL) as [Region, string][];
  return (
    <>
      <section className="hero hero-home">
        <div className="wrap hero-grid">
          <div>
            <h1 className="h-xl">Visit Visa Consultants in <span className="hl">Pakistan</span></h1>
            <div className="hero-sub"><b>Blue Area, Islamabad office</b> UK, USA, Schengen, Canada &amp; {COUNTRIES.length} destinations</div>
            <p className="lead">
              Honest visit-visa advice for Pakistani passport holders: official fees, documents and processing times for every country, bank-statement and cover-letter reviews, verifiable bookings, and a fixed, published price for our work.
            </p>
            <div className="pill-row">
              <Link className="btn btn-apply" href="/tools/visa-checker">Check my visa <Icon name="arrow" size={16} /></Link>
              <Link className="pill" href="/e-visa-countries-for-pakistani">Fast-track e-Visas</Link>
              <Link className="pill" href="/schengen-visa-from-pakistan">Schengen visas</Link>
              <Link className="pill" href="/countries">All {COUNTRIES.length} destinations</Link>
            </div>
            <div className="feat-row">
              <div className="feat glass"><span className="fi"><Icon name="users" /></span><span><b>One consultant, start to finish</b><small>The same person checks, files and follows up</small></span></div>
              <div className="feat glass"><span className="fi"><Icon name="shield" /></span><span><b>Verifiable bookings</b><small>Real, cancellable flight and hotel reservations</small></span></div>
              <div className="feat glass"><span className="fi"><Icon name="briefcase" /></span><span><b>Fixed, published prices</b><small>From {fmtPKR(PACKAGES.A.basic)} · official fees shown separately</small></span></div>
            </div>
          </div>
          <div className="globe-wrap">
            <Earth />
            <div className="globe-card glass"><span className="status on"><i aria-hidden /> Live routes</span><b>{COUNTRIES.length} destinations</b><small>from Islamabad, Lahore &amp; Karachi</small></div>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap stats">
          <div className="stat glass"><b className="grad">{COUNTRIES.length}</b><span className="muted small">country guides</span></div>
          <div className="stat glass"><b className="grad">{COUNTRIES.filter((c) => ["evisa", "eta", "voa", "visafree"].includes(c.route)).length}</b><span className="muted small">online / arrival visas</span></div>
          <div className="stat glass"><b className="grad">29</b><span className="muted small">Schengen states</span></div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="dropbox-strip glass">
            <div className="db-head">
              <span className="db-seal" aria-hidden="true">✓</span>
              <div>
                <span className="eyebrow" style={{ marginBottom: 4 }}>Authorised drop box</span>
                <h2 className="mt0" style={{ margin: 0 }}>Malaysia, Indonesia, Vietnam &amp; Singapore visas through an authorised channel</h2>
                <p className="muted mb0">Our sister company <a href={DROPBOX.url} target="_blank" rel="noopener">{DROPBOX.company}</a> is an authorised visa drop box for these destinations, so your file goes straight into the official channel.</p>
              </div>
            </div>
            <div className="db-flags">
              {DROPBOX.countries.map((s) => COUNTRIES.find((c) => c.slug === s)!).map((c) => (
                <Link key={c.slug} href={countryHref(c)} className="db-flag">
                  <img src={`https://flagcdn.com/w80/${c.code}.png`} alt="" width={36} height={26} loading="lazy" />
                  <span>{c.name.replace(/ \(.*\)/, "")} visit visa</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <h2>Most-requested visit visas</h2>
          <p className="muted">What Pakistanis search for most — each with fees, documents and 20+ FAQs.</p>
          <div className="grid g4">{popular.map((c) => <CountryCard key={c.slug} c={c} />)}</div>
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
                      <li key={c.slug}><Link href={countryHref(c)}><img src={`https://flagcdn.com/w40/${c.code}.png`} alt="" width={20} height={14} loading="lazy" /><span>{c.name}</span></Link></li>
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
            <div className="step glass"><b>We build the file</b><span>Forms, cover letter, bookings, appointment.</span></div>
            <div className="step glass"><b>Submit & travel</b><span>Tracked to the decision, then tickets and insurance.</span></div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <h2>Transparent pricing</h2>
          <p className="muted">Our fee is fixed and published. The official embassy fee is shown separately on every country page.</p>
          <div className="grid g4">
            {Object.entries(PACKAGES).map(([k, p]) => (
              <div key={k} className="glass card eq-card">
                <span className="tag" style={{ alignSelf: "flex-start" }}>{p.label}</span>
                <h3 style={{ marginTop: 10 }}>from {fmtPKR(p.basic)}</h3>
                <p className="small mb0">{p.note}. Standard {fmtPKR(p.standard)} · Premium {fmtPKR(p.premium)}.</p>
              </div>
            ))}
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
        <div className="wrap">
          <span className="eyebrow">Why clients choose us</span>
          <h2>Our service vs doing it yourself vs a typical agent</h2>
          <div className="tbl-wrap">
            <table className="tbl vs-tbl">
              <thead><tr><th>What you get</th><th>Visa Consultants</th><th>Applying yourself</th><th>Typical agent</th></tr></thead>
              <tbody>
                {VS.map(([k, a, b, c]) => <tr key={k}><td>{k}</td><td className="vs-us">{a}</td><td>{b}</td><td>{c}</td></tr>)}
              </tbody>
            </table>
          </div>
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
