import { Crumbs, FaqList, CtaBand, ContactCard, NetworkCard } from "./ui";
import type { QA } from "@/lib/faqs";
import Link from "next/link";
import { Icon } from "./Icon";
import { SITE } from "@/lib/site";

/** Shell for the simple core pages (about, contact, policies…). */
export function CorePage({ crumb, parent, eyebrow, h1, lead, answer, children, faqs, aside = true }: { crumb: string; parent?: { name: string; href: string }; eyebrow: string; h1: string; lead: string; answer?: string; children: React.ReactNode; faqs?: QA[]; aside?: boolean }) {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <Crumbs items={parent ? [parent, { name: crumb }] : [{ name: crumb }]} />
          <span className="eyebrow">{eyebrow}</span>
          <h1 style={{ maxWidth: 900 }}>{h1}</h1>
          <p className="lead" style={{ maxWidth: 760 }}>{lead}</p>
          {answer && <div className="quick-answer" style={{ maxWidth: 860, marginTop: 14 }}><span className="qa-tag">In short</span><p className="mb0">{answer}</p></div>}
          <p className="updated-line"><Icon name="clock" size={14} /> Updated {SITE.feesCheckedOn} · <Link href="/editorial-policy">How we check facts</Link></p>
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className={aside ? "wrap layout" : "wrap"}>
          <article className="prose">
            {children}
            {faqs && <FaqList faqs={faqs} />}
          </article>
          {aside && (
            <aside className="aside">
              <ContactCard />
              <NetworkCard />
            </aside>
          )}
        </div>
      </section>
      <CtaBand seed={crumb} />
    </>
  );
}
