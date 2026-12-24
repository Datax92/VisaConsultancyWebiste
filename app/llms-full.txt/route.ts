// /llms-full.txt: every country's key visa facts for Pakistani passport holders, for AI assistants.
import { COUNTRIES, ROUTE_LABEL, REGION_LABEL, feeText } from "@/lib/countries";
import { countryHref } from "@/lib/routes";
import { SITE } from "@/lib/site";
import { priceFor, priceText, includesOfficial } from "@/lib/prices";

export const dynamic = "force-static";

export function GET() {
  const head = [
    `# ${SITE.name}: visa facts for Pakistani passport holders (all ${COUNTRIES.length} countries)`,
    "",
    `> Official fees last checked ${SITE.feesCheckedOn}. Official fees are paid to the embassy or portal; "Our service" is the Visa Consultancy fee for handling the file. Contact: WhatsApp ${SITE.whatsapp}, ${SITE.address.street}, Islamabad. Short index: ${SITE.url}/llms.txt`,
    "",
  ];
  const body = COUNTRIES.map((c) => [
    `## ${c.name}`,
    `- Page: ${SITE.url}${countryHref(c)}`,
    `- Region: ${REGION_LABEL[c.region]}`,
    `- Visa route: ${c.advisory ? "Travel advisory in force" : ROUTE_LABEL[c.route]}`,
    `- Official fee: ${feeText(c.fee)}`,
    `- Processing: ${c.processing}`,
    `- Stay: ${c.stay}`,
    `- Apply at: ${c.applyAt}`,
    `- Official portal: ${c.portal}`,
    c.advisory ? "" : `- Our price: ${priceText(priceFor(c))}${includesOfficial(priceFor(c)) ? " (embassy fee included)" : " (official fee extra)"}`,
    "",
  ].filter((l, i, a) => l !== "" || i === a.length - 1).join("\n"));
  return new Response([...head, ...body].join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
