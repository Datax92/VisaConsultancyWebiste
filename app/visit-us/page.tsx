import Link from "next/link";
import { seoDescription, ogFor, twFor } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { pickBank } from "@/lib/faqs";
import { CorePage } from "@/components/CorePage";
import { MapEmbed, MAP_LINK, DIRECTIONS_LINK } from "@/components/MapEmbed";
import { Reviews } from "@/components/Reviews";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/ui";
import { pageLd } from "@/lib/schema";

const title = "Visit Our Office in Blue Area, Islamabad | Map & Directions";
const description = seoDescription(`Visit Visa Consultancy at ${SITE.address.street}, Islamabad. Map, directions, opening hours (${SITE.hours}), what to bring and Google reviews.`);

export const metadata = { title, description, alternates: { canonical: "/visit-us" }, openGraph: ogFor("/visit-us", title, description), twitter: twFor(title, description) };

const BRING = [
  "Original passport (valid for at least 6 months) and any old passports with visas",
  "CNIC copy, and the CNICs of family members travelling with you",
  "Bank statement for the last 6 months, or a printout you can show on your phone",
  "Proof of job or business: salary slips, NOC, NTN or business registration",
  "Your travel dates and, if you have them, hotel or invitation details",
];

const faqs = [
  { q: "Where exactly is your office?", a: `${SITE.address.street}, ${SITE.address.city} ${SITE.address.postal}. Fazal-e-Haq Road runs through Blue Area; Aaly Plaza is on it. Use the map on this page or the "Get directions" button for turn-by-turn directions.` },
  { q: "What are your opening hours?", a: `${SITE.hours}. We are closed on Sundays and public holidays; WhatsApp messages sent then are answered the next working day.` },
  { q: "Do I need an appointment to visit?", a: "Walk-ins are welcome. A quick WhatsApp message before you come lets us keep a consultant free and tell you exactly which documents to bring." },
  { q: "Can I do everything without visiting?", a: "Yes. Most clients send documents on WhatsApp or email. You only need to come in if a passport has to be handed over for a sticker visa, or if you prefer to talk face to face." },
  { q: "Where can I read your reviews?", a: `On our Google Business Profile, listed as ${SITE.gbp.name}. The review box on this page links straight to it.` },
  ...pickBank(["agency", "documents"], 20, "visit-us"),
];

export default function VisitUs() {
  return (
    <CorePage
      crumb="Visit us" eyebrow="Blue Area, Islamabad" h1="Visit our office in Islamabad"
      lead="Come in for a document check, hand over a passport, or just talk your plan through with a consultant."
      answer={`Visa Consultancy is at ${SITE.address.street}, Islamabad ${SITE.address.postal}. We are open ${SITE.hours.replace("·", "from")}. Walk-ins are welcome; WhatsApp ${SITE.whatsapp} before you come so we can tell you which documents to bring.`}
      faqs={faqs}
    >
      <div className="visit-grid">
        <MapEmbed height={420} className="glass" />
        <div className="block glass visit-card">
          <h2 className="mt0">Office address</h2>
          <p className="visit-addr"><Icon name="pin" size={18} /> <span>{SITE.address.street}<br />{SITE.address.city}, {SITE.address.region} {SITE.address.postal}</span></p>
          <p><Icon name="clock" size={16} /> {SITE.hours}</p>
          <p><Icon name="phone" size={16} /> <a href={SITE.phoneHref}>{SITE.phone}</a> · <Icon name="chat" size={16} /> <a href={SITE.whatsappHref}>{SITE.whatsapp}</a></p>
          <div className="btn-row">
            <a className="btn btn-apply" href={DIRECTIONS_LINK} target="_blank" rel="noopener"><Icon name="arrow" size={16} /> Get directions</a>
            <a className="btn btn-ghost" href={MAP_LINK} target="_blank" rel="noopener">Open in Google Maps</a>
            <a className="btn btn-wa" href={SITE.whatsappHref}>Tell us you're coming</a>
          </div>
        </div>
      </div>

      <div className="block glass">
        <h2 className="mt0">What to bring to your first visit</h2>
        <ul>{BRING.map((b) => <li key={b}>{b}</li>)}</ul>
        <p className="mb0">Not sure what applies to you? Build a personal list with our <Link href="/tools/document-checklist">document checklist tool</Link>.</p>
      </div>

      <Reviews title="Reviews from clients who visited us" />
      <JsonLd data={pageLd({ path: "/visit-us", name: "Visit our office in Islamabad", description })} />
    </CorePage>
  );
}
