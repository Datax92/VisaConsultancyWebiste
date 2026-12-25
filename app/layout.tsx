import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Poppins, Playfair_Display, Outfit } from "next/font/google";

// Site type: Poppins for all text and headings + Playfair Display (Times-style serif) for italic accents
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-poppins", display: "swap" });
const outfit = Outfit({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-outfit", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["500", "700"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
import { SITE } from "@/lib/site";
import { OG_IMAGE } from "@/lib/seo";
import { Aurora, Header, Footer, JsonLd, businessSchema } from "@/components/ui";
import { TravelGuideFab } from "@/components/TravelGuide";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} — Visit Visas for Pakistanis`, template: `%s` },
  description: SITE.tagline,
  applicationName: SITE.name,
  openGraph: { siteName: SITE.name, type: "website", locale: "en_PK", images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", images: [OG_IMAGE.url] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#060a18", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${playfair.variable} ${outfit.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.getItem('theme')==='light')document.documentElement.dataset.theme='light'}catch(e){}" }} />
      </head>
      <body>
        <a href="#main" className="sr">Skip to content</a>
        <Aurora />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        {process.env.GEMINI_API_KEY ? <TravelGuideFab /> : null /* shown once the Gemini key is set on Vercel */}
        <JsonLd data={[businessSchema(), { "@context": "https://schema.org", "@type": "WebSite", "@id": `${SITE.url}/#website`, name: SITE.name, alternateName: "VisaConsultancy.pk", url: SITE.url, inLanguage: "en-PK", publisher: { "@id": `${SITE.url}/#business` } }]} />
      </body>
    </html>
  );
}
