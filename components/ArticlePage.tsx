import Link from "next/link";
import { countryHref, articleHref } from "@/lib/routes";
import { Article, ARTICLES, articleAnswer } from "@/lib/pages";
import { COUNTRIES, feeText, pageSlug, ROUTE_LABEL } from "@/lib/countries";
import { hash } from "@/lib/faqs";
import { SITE } from "@/lib/site";
import { Crumbs, FaqList, CountryCard, CtaBand, ContactCard, NetworkCard, SectionBlock, JsonLd } from "./ui";
import { Icon } from "./Icon";
import { pageLd } from "@/lib/schema";
import { URDU_VERSIONS } from "@/lib/meta";

const KIND_CRUMB: Record<Article["kind"], { name: string; href: string }> = {
  hub: { name: "Countries", href: "/countries" },
  service: { name: "Services", href: "/services" },
  guide: { name: "Blog", href: "/blog" },
  city: { name: "Locations", href: "/locations" },
};

function relatedLink(slug: string) {
  const a = ARTICLES.find((x) => x.slug === slug);
  if (a) return { href: articleHref(a), label: a.h1 };
  const c = COUNTRIES.find((x) => pageSlug(x) === slug);
  if (c) return { href: countryHref(c), label: `${c.name} visit visa` };
  if (slug === "pricing") return { href: "/pricing", label: "Our pricing" };
  return null;
}

export function ArticlePage({ a }: { a: Article }) {
  const rel = (a.related ?? []).map(relatedLink).filter(Boolean) as { href: string; label: string }[];
  const siblings = ARTICLES.filter((x) => x.kind === a.kind && x.slug !== a.slug).slice(0, 6);
  // Pull a few real country examples into guides/services so they carry concrete data
  const pool = COUNTRIES.filter((c) => c.popular || c.tier === "C");
  const k = hash(a.slug);
  const examples = a.kind === "guide" || a.kind === "service" || a.kind === "city"
    ? [0, 1, 2, 3, 4].map((i) => pool[(k + i * 7) % pool.length]).filter((c, i, arr) => arr.indexOf(c) === i)
    : [];

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <Crumbs items={[KIND_CRUMB[a.kind], { name: a.h1.length > 50 ? a.eyebrow : a.h1 }]} />
          <span className="eyebrow">{a.eyebrow}</span>
          <h1 style={{ maxWidth: 900 }}>{a.h1}</h1>
          <p className="lead" style={{ maxWidth: 760 }}>{a.lead}</p>
          <p className="updated-line"><Icon name="clock" size={14} /> Updated {SITE.feesCheckedOn} · Reviewed by the {SITE.name} team · <Link href="/editorial-policy">How we check facts</Link></p>
          <div className="btn-row">
            <a className="btn btn-wa" href={SITE.whatsappHref}>Ask on WhatsApp</a>
            <a className="btn btn-ghost" href="#faq">{a.faqs.length} FAQs</a>
            {URDU_VERSIONS[a.slug] && <Link className="btn btn-ghost" href={URDU_VERSIONS[a.slug]} hrefLang="ur" lang="ur">اردو میں پڑھیں</Link>}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0, paddingBottom: 0 }}>
        <div className="wrap"><div className="quick-answer" style={{ maxWidth: 860 }}>
          <span className="qa-tag">In short</span>
          <p className="mb0">{articleAnswer(a)}</p>
        </div></div>
      </section>

      {a.countries && a.countries.length > 0 && (
        <section style={{ paddingTop: 0 }}>
          <div className="wrap">
            <h2>{a.countries.length} {a.countries.length === 1 ? "country" : "countries"} in this guide</h2>
            <div className="grid g4">{a.countries.map((c) => <CountryCard key={c.slug} c={c} />)}</div>
            <div className="tbl-wrap" style={{ marginTop: 22 }}>
              <table className="tbl">
                <thead><tr><th>Country</th><th>Route</th><th>Official fee</th><th>Processing</th><th>Stay</th></tr></thead>
                <tbody>
                  {a.countries.map((c) => (
                    <tr key={c.slug}>
                      <td><Link href={countryHref(c)}>{c.name}</Link></td>
                      <td>{ROUTE_LABEL[c.route]}</td>
                      <td>{feeText(c.fee)}</td>
                      <td>{c.processing}</td>
                      <td>{c.stay}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="small muted" style={{ marginTop: 10 }}>Official fees approximate, last checked {SITE.feesCheckedOn}. Each country page links its official portal.</p>
          </div>
        </section>
      )}

      <section style={{ paddingTop: 10 }}>
        <div className="wrap layout">
          <article className="prose">
            {a.sections.map((s) => <SectionBlock key={s.h} s={s} />)}

            {examples.length > 0 && (
              <div className="block glass">
                <h2 className="mt0">How this applies to popular destinations</h2>
                <div className="tbl-wrap">
                  <table className="tbl">
                    <thead><tr><th>Destination</th><th>Route</th><th>Official fee</th><th>Typical processing</th></tr></thead>
                    <tbody>
                      {examples.map((c) => (
                        <tr key={c.slug}><td><Link href={countryHref(c)}>{c.name}</Link></td><td>{ROUTE_LABEL[c.route]}</td><td>{feeText(c.fee)}</td><td>{c.processing}</td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {rel.length > 0 && (
              <div className="block glass">
                <h2 className="mt0">Read next</h2>
                <ul>{rel.map((r) => <li key={r.href}><Link href={r.href}>{r.label}</Link></li>)}</ul>
              </div>
            )}

            <FaqList faqs={a.faqs} />
          </article>
          <aside className="aside">
            <ContactCard />
            <div className="glass card">
              <h3>Related</h3>
              {siblings.map((s) => <p key={s.slug} className="small" style={{ marginBottom: 8 }}><Link href={articleHref(s)}>{s.h1}</Link></p>)}
            </div>
            <NetworkCard />
          </aside>
        </div>
      </section>
      <CtaBand seed={a.slug} />
      <JsonLd data={pageLd({ path: articleHref(a), name: a.h1, description: a.description, type: a.kind === "guide" ? "Article" : a.kind === "hub" ? "CollectionPage" : "WebPage", speakable: ["h1", ".quick-answer"] })} />
    </>
  );
}
