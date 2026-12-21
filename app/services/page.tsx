import { seoTitle, seoDescription, ogFor, twFor } from "@/lib/seo";
import { CorePage } from "@/components/CorePage";
import { ArticleIndex } from "@/components/ArticleIndex";
import { SERVICES } from "@/lib/pages";
import { pickBank } from "@/lib/faqs";

export const metadata = { title: seoTitle("Visa & Travel Services in Pakistan — Visit Visas, Tickets, Insurance | VisaConsultants.pk"), description: seoDescription("Every service we offer from our Islamabad office: visit, family and business visas, appointments, air tickets, hotels, insurance, attestation and refusal reviews."), alternates: { canonical: "/services" },
  openGraph: ogFor("/services"),
  twitter: twFor(), };

export default function Page() {
  return (
    <CorePage crumb="Services" eyebrow="What we do" h1="Visa and travel services" lead="From the visa file to the flight home: each service is priced up front and handled by the same team in Blue Area, Islamabad." faqs={pickBank(["agency", "travel"], 20, "services-index")}>
      <ArticleIndex items={SERVICES} />
    </CorePage>
  );
}
