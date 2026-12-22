import { seoTitle, seoDescription, ogFor, twFor } from "@/lib/seo";
import { NETWORK, SITE } from "@/lib/site";
import { pickBank } from "@/lib/faqs";
import { CorePage } from "@/components/CorePage";

export const metadata = {
  title: "Our Websites: OS Consultants, OS Travels & VisaConsultancy.pk",
  description: seoDescription("Our network: osconsultants.pk for consultancy, ostravels.com and ostravels.pk for tickets, hotels, tours and Umrah — one team, one standard."),
  alternates: { canonical: "/our-websites" },
  openGraph: ogFor("/our-websites"),
  twitter: twFor(),
};

const faqs = [
  { q: "Are OS Consultants, OS Travels and Visa Consultants the same company?", a: "They're part of the same OS group, each focused on a different service, with the same team standards." },
  { q: "Which site should I use for air tickets?", a: "OS Travels (ostravels.com / ostravels.pk) for tickets, hotels, tours and Umrah." },
  { q: "Which site handles study or immigration?", a: "OS Consultants (osconsultants.pk) offers wider consultancy including profile assessment." },
  ...pickBank(["travel", "agency"], 20, "our-websites"),
];

export default function Network() {
  return (
    <CorePage answer="VisaConsultancy.pk handles visit visas. Our sister websites, OS Consultants and OS Travels (ostravels.com and ostravels.pk), cover consultancy, air tickets and holiday tours. All three are run by the same Islamabad team, so one WhatsApp conversation can cover your visa, ticket and hotel together." crumb="Our websites" eyebrow="Our network" h1="One team, three websites" lead={`${SITE.name} focuses on visit visas. Our sister websites cover consultancy, ticketing and tours.`} faqs={faqs}>
      {NETWORK.map((n) => (
        <div key={n.url} className="block glass">
          <h2 className="mt0">{n.name}</h2>
          <p>{n.blurb}</p>
          <a className="btn btn-ghost" href={n.url} target="_blank" rel="noopener">Visit {n.label} ↗</a>
        </div>
      ))}
    </CorePage>
  );
}
