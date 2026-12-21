import Link from "next/link";
import { SITE } from "@/lib/site";
import { GBP_RATING } from "@/lib/reviews";
import { COUNTRIES } from "@/lib/countries";
import { B2B_CITIES, B2B_SERVICES, B2B_LIMITS, SINCE, YEARS, b2bHref, embassyLine, type B2BCity } from "@/lib/b2b";
import { CorePage } from "./CorePage";
import { Icon } from "./Icon";
import { JsonLd } from "./ui";
import { pageLd } from "@/lib/schema";
import type { QA } from "@/lib/faqs";

const waText = (city?: string) => `https://wa.me/${SITE.whatsappHref.split("/").pop()}?text=${encodeURIComponent(`Assalam o Alaikum, I'd like to register my travel agency${city ? ` in ${city}` : ""} as a B2B partner. Agency name: `)}`;

function TrackRecord() {
  return (
    <div className="b2b-proof">
      <div><b>Since {SINCE}</b><span>{YEARS}+ years in Islamabad</span></div>
      {GBP_RATING && <div><b>{GBP_RATING.rating}★ Google</b><span>{GBP_RATING.count} reviews</span></div>}
      <div><b>Authorised</b><span>drop box for 4 countries</span></div>
      <div><b>{COUNTRIES.length}</b><span>destinations covered</span></div>
    </div>
  );
}

export function B2BPage({ city, faqs, path, title, description }: { city?: B2BCity; faqs: QA[]; path: string; title: string; description: string }) {
  const where = city ? city.name : "Pakistan";
  const others = B2B_CITIES.filter((c) => c.slug !== city?.slug);
  const provinces = [...new Set(B2B_CITIES.map((c) => c.province))];
  const answer = city
    ? `${embassyLine(city)} Visa Consultants is ${city.name} agents' partner in Islamabad: we submit and collect files at embassies, run our authorised drop box for Malaysia, Indonesia, Vietnam and Singapore, and handle attestations. Net agent rates are shared after registration; working since ${SINCE}.`
    : `Visa Consultants is a B2B visa partner in Islamabad for travel agencies across Pakistan. We submit and collect files at embassies, run an authorised drop box for Malaysia, Indonesia, Vietnam and Singapore, book appointments and review files. Net agent rates are shared privately after registration; we have worked since ${SINCE}.`;

  return (
    <CorePage
      crumb={city ? city.name : "B2B for travel agents"}
      parent={city ? { name: "B2B for travel agents", href: "/b2b" } : undefined}
      eyebrow={city ? `B2B · ${city.province}` : `B2B · since ${SINCE}`}
      h1={city ? `B2B visa services for travel agents in ${city.name}` : "B2B visa services for travel agents in Pakistan"}
      lead={city ? city.intro : "Your clients, your brand, our Islamabad desk. Agencies across Pakistan send us the embassy work they can't do locally, and we return approved passports to their counter."}
      answer={answer}
      faqs={faqs}
    >
      <TrackRecord />

      {city && (
        <div className="block glass">
          <h2 className="mt0">Why {city.name} agents need an Islamabad partner</h2>
          <div className="tbl-wrap"><table className="tbl"><tbody>
            <tr><td>Province</td><td>{city.province}</td></tr>
            <tr><td>Embassies in {city.name}</td><td>{embassyLine(city)}</td></tr>
            {city.vfs && <tr><td>Visa centres locally</td><td>{city.vfs}</td></tr>}
            <tr><td>Travel to Islamabad</td><td>{city.travel[0].toUpperCase() + city.travel.slice(1)}</td></tr>
            <tr><td>How passports reach us</td><td>{city.courier[0].toUpperCase() + city.courier.slice(1)}</td></tr>
            <tr><td>Also serving</td><td>{city.nearby.join(", ")}</td></tr>
          </tbody></table></div>
          {city.note && <p className="mb0" style={{ marginTop: 14 }}>{city.note}</p>}
        </div>
      )}

      <div className="block glass">
        <h2 className="mt0">What we do for {city ? `${city.name} ` : ""}travel agencies</h2>
        <div className="b2b-grid">
          {B2B_SERVICES.map((s) => (
            <div key={s.t} className="b2b-svc"><span className="fi"><Icon name={s.icon as never} size={18} /></span><div><b>{s.t}</b>{!city && <p>{s.d}</p>}</div></div>
          ))}
        </div>
        {city && <p className="small muted mb0" style={{ marginTop: 12 }}>Details of each service, our full process and terms are on the <Link href="/b2b">B2B overview</Link>.</p>}
      </div>

      <div className="block glass">
        <h2 className="mt0">How it works for agents in {where}</h2>
        <ol className="b2b-steps">
          <li><b>Register on WhatsApp.</b> Agency name, city and licence or business details; we confirm within a working day and share net rates.</li>
          <li><b>Send scans first.</b> We check the file against the embassy list and tell you what is missing before anything is posted.</li>
          <li><b>Send the passport.</b> {city ? `From ${city.name}, usually by ${city.courier}.` : "By tracked courier to our Blue Area office."} We photo-log it on arrival.</li>
          <li><b>We submit and follow up.</b> You get status updates in your agency WhatsApp group, unbranded if you prefer.</li>
          <li><b>Passport returned.</b> Same day as collection, by tracked courier, to your counter.</li>
        </ol>
      </div>

      <div className="block glass b2b-rates">
        <h2 className="mt0">Agent rates{city ? ` for ${city.name} agencies` : ""}</h2>
        <p>We don't publish B2B prices. Registered agencies get <b>net rates below our retail prices</b>, agreed in writing per country before any work starts. Official embassy fees are always passed on at cost, with no mark-up.</p>
        <div className="btn-row">
          <a className="btn btn-wa" href={waText(city?.name)}><Icon name="chat" size={16} /> Register as a B2B partner</a>
          <a className="btn btn-ghost" href={SITE.phoneHref}><Icon name="phone" size={16} /> {SITE.phone}</a>
        </div>
      </div>

      <div className="block glass">
        <h2 className="mt0">Our limits: what we will and won't do</h2>
        <ul>{(city ? B2B_LIMITS.map((l) => l.split(/[.:]/)[0] + ".") : B2B_LIMITS).map((l) => <li key={l}>{l}</li>)}</ul>
      </div>

      <div className="block glass">
        <h2 className="mt0">{city ? "B2B visa services in other cities" : "B2B visa services by city"}</h2>
        {provinces.map((p) => {
          const list = others.filter((c) => c.province === p);
          return list.length ? (
            <div key={p} className="b2b-prov"><h3>{p}</h3><ul className="b2b-cities">{list.map((c) => <li key={c.slug}><Link href={b2bHref(c)}>Travel agents in {c.name}</Link></li>)}</ul></div>
          ) : null;
        })}
        {city && <p className="mb0"><Link href="/b2b">All B2B services for travel agents in Pakistan →</Link></p>}
      </div>

      <JsonLd data={[
        pageLd({ path, name: title, description }),
        {
          "@context": "https://schema.org", "@type": "Service", "@id": `${SITE.url}${path}#service`,
          name: city ? `B2B visa services for travel agents in ${city.name}` : "B2B visa services for travel agents in Pakistan",
          serviceType: "B2B visa processing for travel agencies",
          provider: { "@id": `${SITE.url}/#business` },
          audience: { "@type": "BusinessAudience", audienceType: "Travel agencies and tour operators" },
          areaServed: city ? { "@type": "City", name: city.name, containedInPlace: { "@type": "AdministrativeArea", name: city.province } } : { "@type": "Country", name: "Pakistan" },
        },
      ]} />
    </CorePage>
  );
}
