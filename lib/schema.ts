// Page-level JSON-LD: WebPage / Article with dates, publisher, and speakable sections for voice assistants.
import { SITE } from "./site";

export const UPDATED_ISO = "2026-12-19";

export function pageLd({ path, name, description, type = "WebPage", speakable = ["h1", ".quick-answer", ".lead"], lang = "en-PK" }: { path: string; name: string; description: string; type?: "WebPage" | "Article" | "CollectionPage"; speakable?: string[]; lang?: string }) {
  const url = `${SITE.url}${path}`;
  const base = {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#page`,
    url,
    name,
    headline: name,
    description,
    inLanguage: lang,
    isPartOf: { "@id": `${SITE.url}/#website` },
    publisher: { "@id": `${SITE.url}/#business` },
    dateModified: UPDATED_ISO,
    image: `${SITE.url}/og-default.png`,
    speakable: { "@type": "SpeakableSpecification", cssSelector: speakable },
  };
  return type === "Article"
    ? { ...base, mainEntityOfPage: url, datePublished: UPDATED_ISO, author: { "@type": "Organization", "@id": `${SITE.url}/#business`, name: `${SITE.name} editorial team`, url: `${SITE.url}/editorial-policy` } }
    : base;
}
