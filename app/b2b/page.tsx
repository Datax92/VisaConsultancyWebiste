import { B2BPage } from "@/components/B2BPage";
import { B2B_FAQS, SINCE } from "@/lib/b2b";
import { ogFor, twFor, seoDescription } from "@/lib/seo";

const title = "B2B Visa Services for Travel Agents in Pakistan | 2026-27";
const description = seoDescription(`B2B visa partner in Islamabad for Pakistani travel agencies since ${SINCE}: embassy submissions, authorised drop box, appointments, file checks and attestation. Net agent rates on request.`);
export const metadata = { title, description, alternates: { canonical: "/b2b" }, openGraph: ogFor("/b2b", title, description), twitter: twFor(title, description) };

export default function Page() {
  return <B2BPage faqs={B2B_FAQS} path="/b2b" title={title} description={description} />;
}
