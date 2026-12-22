import { seoTitle, seoDescription, ogFor, twFor } from "@/lib/seo";
import Link from "next/link";
import { countryHref, articleHref } from "@/lib/routes";
import { SITE } from "@/lib/site";
import { CITIES } from "@/lib/pages";
import { pickBank } from "@/lib/faqs";
import { CorePage } from "@/components/CorePage";
import { QuickEnquiry } from "@/components/QuickEnquiry";
import { COUNTRIES } from "@/lib/countries";

export const metadata = {
  title: seoTitle("Contact Visa Consultants — Blue Area Islamabad, WhatsApp & Phone"),
  description: seoDescription(`Visit us at ${SITE.address.street}, Islamabad, call ${SITE.phone} or WhatsApp ${SITE.whatsapp}. ${SITE.hours}.`),
  alternates: { canonical: "/contact" },
  openGraph: ogFor("/contact"),
  twitter: twFor(),
};

const faqs = [
  { q: "What's the fastest way to reach you?", a: `WhatsApp ${SITE.whatsapp}. Send your passport's first page and travel dates for the quickest reply.` },
  { q: "Do I need an appointment to visit the office?", a: "Walk-ins are welcome; appointments avoid waiting at busy times." },
  { q: "Do you work on Sundays?", a: `Our hours are ${SITE.hours}. WhatsApp messages sent on Sunday are answered on Monday morning.` },
  ...pickBank(["airport", "agency"], 20, "contact"),
];

export default function Contact() {
  const q = encodeURIComponent(`${SITE.gbp.name}, Blue Area, Islamabad`);
  return (
    <CorePage answer="The fastest way to reach Visa Consultants is WhatsApp on +92 334 5500277, answered Monday to Saturday, 10 AM to 7 PM. You can also call (051) 2120701, email info@visaconsultancy.pk, or visit Office 3, Aaly Plaza, Fazal-e-Haq Road, G-6/2 Blue Area, Islamabad. Clients outside Islamabad are served fully on WhatsApp." crumb="Contact" eyebrow="We reply fast" h1="Contact Visa Consultants" lead="Message us on WhatsApp, call, or visit our office in Blue Area, Islamabad." faqs={faqs}>
      <div className="block glass">
        <h2 className="mt0">Send us a quick message</h2>
        <p className="muted">Only your name and destination. We reply on WhatsApp with your document list and our fixed price.</p>
        <QuickEnquiry
          compact
          whatsapp={SITE.whatsappHref}
          europe={["Schengen (not sure which country)", ...COUNTRIES.filter((c) => c.region === "schengen" && !c.advisory).map((c) => c.name).sort(), "United Kingdom"]}
          other={COUNTRIES.filter((c) => c.popular && c.region !== "schengen" && c.code !== "gb").map((c) => c.name).concat("Somewhere else")}
        />
      </div>
      <div className="block glass">
        <h2 className="mt0">Office</h2>
        <p>{SITE.address.street}<br />{SITE.address.city}, {SITE.address.region} {SITE.address.postal}</p>
        <p>Landline: <a href={SITE.phoneHref}>{SITE.phone}</a> · Mobile (call): <a href={SITE.mobileHref}>{SITE.mobile}</a> · WhatsApp: <a href={SITE.whatsappHref}>{SITE.whatsapp}</a> · Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
        <p>{SITE.hours}</p>
        <div className="btn-row"><Link className="btn btn-apply" href="/visit-us">Map &amp; directions</Link><a className="btn btn-ghost" href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener">Open in Google Maps</a><a className="btn btn-ghost" href={SITE.gbp.url} target="_blank" rel="noopener">Our Google reviews</a></div>
      </div>
      <div className="block glass">
        <h2 className="mt0">Serving clients across Pakistan</h2>
        <ul>{CITIES.map((c) => <li key={c.slug}><Link href={articleHref(c)}>{c.h1}</Link></li>)}</ul>
      </div>
    </CorePage>
  );
}
