import { seoTitle, seoDescription, ogFor, twFor } from "@/lib/seo";
import Link from "next/link";
import { SITE, NETWORK, DROPBOX } from "@/lib/site";
import { COUNTRIES } from "@/lib/countries";
import { pickBank } from "@/lib/faqs";
import { CorePage } from "@/components/CorePage";

export const metadata = {
  title: seoTitle("About Visa Consultants — Islamabad Visa & Travel Team"),
  description: seoDescription("Who we are: the Visa Consultants team in Blue Area, Islamabad — visit visas, ticketing and travel services for Pakistani travellers, with fixed prices and honest advice."),
  alternates: { canonical: "/about" },
  openGraph: ogFor("/about"),
  twitter: twFor(),
};

const faqs = [
  { q: "Who runs Visa Consultants?", a: "Visa Consultants is part of the OS group, alongside OS Consultants and OS Travels, operating from Blue Area, Islamabad." },
  { q: "Are you a government office?", a: "No. We are a private consultancy. Visa decisions are made only by embassies and immigration authorities." },
  { q: "Do you handle work or immigration visas?", a: "This site focuses on visit visas. For study, work and immigration, our sister site osconsultants.pk can help." },
  ...pickBank(["agency", "general"], 20, "about"),
];

export default function About() {
  return (
    <CorePage crumb="About" eyebrow="Our story" h1="A visa team that tells you the truth" lead="We started Visa Consultants to give Pakistani travellers what we wished existed: published prices, official sources, and advice that isn't afraid to say 'you don't need us for this one'." faqs={faqs}>
      <div className="block glass">
        <h2 className="mt0">What we believe</h2>
        <ul>
          <li>Prices should be written down before you pay</li>
          <li>Official fees belong to the embassy — we show them separately, at cost</li>
          <li>No one can guarantee a visa, and we never will</li>
          <li>Your applications should be in your own name and email</li>
          <li>A good file is honest, consistent and complete</li>
        </ul>
      </div>
      <div className="block glass">
        <h2 className="mt0">Our network</h2>
        <p><b>Authorised drop box:</b> our sister company <a href={DROPBOX.url} target="_blank" rel="noopener">{DROPBOX.company}</a> is an authorised visa drop box for Malaysia, Indonesia, Vietnam and Singapore. Applications for these countries go through that authorised channel.</p>
        {NETWORK.map((n) => <p key={n.url}><a href={n.url} target="_blank" rel="noopener"><b>{n.name}</b> ({n.label})</a> — {n.blurb}</p>)}
      </div>
      <div className="block glass">
        <h2 className="mt0">Where to find us</h2>
        <p>{SITE.address.street}, {SITE.address.city} {SITE.address.postal}. {SITE.hours}. Covering {COUNTRIES.length} destinations — <Link href="/countries">browse all</Link>.</p>
      </div>
    </CorePage>
  );
}
