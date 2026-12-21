import { seoTitle, seoDescription, ogFor, twFor } from "@/lib/seo";
import Link from "next/link";
import { CorePage } from "@/components/CorePage";
import { ToolGrid } from "@/components/ToolGrid";
import { pickBank } from "@/lib/faqs";
import { TOOLS } from "@/lib/tools";

export const metadata = {
  title: seoTitle("Free Visa Tools for Pakistanis — Checker, Calculators & Assessments"),
  description: seoDescription("Free visa tools for Pakistani travellers: visa requirement checker, profile assessment, refusal decoder, Schengen 90/180 calculator, cost calculator and passport index."),
  alternates: { canonical: "/tools" },
  openGraph: ogFor("/tools"),
  twitter: twFor(),
};

export default function Tools() {
  return (
    <CorePage crumb="Tools" eyebrow="Free · no sign-up" h1="Free visa tools for Pakistani travellers" lead="Check what a country requires, test how strong your file is, decode a refusal, work out your bank balance, build a document checklist and plan your dates — free, in your browser, nothing stored." faqs={pickBank(["travel", "agency"], 20, "tools-index")}>
      <ToolGrid />
    </CorePage>
  );
}
