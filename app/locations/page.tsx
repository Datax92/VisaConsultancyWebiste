import { seoTitle, seoDescription, ogFor, twFor } from "@/lib/seo";
import { CorePage } from "@/components/CorePage";
import { ArticleIndex } from "@/components/ArticleIndex";
import { CITIES } from "@/lib/pages";
import { pickBank } from "@/lib/faqs";

export const metadata = { title: seoTitle("Visa Consultants Across Pakistan — Islamabad, Lahore, Karachi & More"), description: seoDescription("Visa help for clients in Islamabad, Rawalpindi, Lahore, Karachi, Peshawar and Faisalabad: local visa centres, airports and how we work remotely."), alternates: { canonical: "/locations" },
  openGraph: ogFor("/locations"),
  twitter: twFor(), };

export default function Page() {
  return (
    <CorePage crumb="Locations" eyebrow="Serving all of Pakistan" h1="Visa consultants across Pakistan" lead="Our office is in Blue Area, Islamabad, and we file for clients nationwide. Each city page lists the local visa centres and airports you'll actually use." faqs={pickBank(["airport", "agency"], 20, "locations-index")}>
      <ArticleIndex items={CITIES} />
    </CorePage>
  );
}
