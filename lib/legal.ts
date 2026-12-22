import { SITE } from "./site";

type Doc = { h: string; p: string[] }[];

// REVIEW: have these reviewed by your legal adviser before launch.
export const LEGAL: Record<string, Doc> = {
  "privacy-policy": [
    { h: "What we collect", p: ["Information you send us to prepare your application: name, contact details, passport and CNIC copies, financial and employment documents, and travel plans."] },
    { h: "How we use it", p: ["Only to prepare and submit your application, book travel you request, and contact you about it. We do not sell or share your data with marketers."] },
    { h: "Who we share it with", p: ["Embassies, visa centres, official portals, airlines, hotels and insurers — only as needed for the service you asked for."] },
    { h: "How long we keep it", p: ["We keep files for as long as needed for your application and our legal record-keeping, then delete or return them. You can ask us to delete your data at any time."] },
    { h: "Contact", p: [`Privacy questions: ${SITE.email}.`] },
  ],
  "terms-and-conditions": [
    { h: "Our service", p: ["We provide consultancy, document checking and review, bookings and submission support. We do not decide visa applications and cannot guarantee any outcome."] },
    { h: "Fees", p: ["Service fees are as published or quoted in writing. Official fees are paid at cost to the relevant authority and are non-refundable by them."] },
    { h: "Your responsibilities", p: ["You must provide true, complete information and genuine documents. We will not submit documents we believe to be false."] },
    { h: "Refunds", p: ["Service fees cover work already performed. If you cancel before we start work, the service fee is refunded in full."] },
    { h: "Governing law", p: ["These terms are governed by the laws of Pakistan; disputes fall under the courts of Islamabad."] },
  ],
  disclaimer: [
    { h: "Information only", p: [`Visa rules, fees and processing times change often. Information on this site was checked in ${SITE.feesCheckedOn} and may since have changed. Always confirm with the official portal linked on each page.`] },
    { h: "Not a government website", p: [`${SITE.name} is a private consultancy and is not affiliated with any embassy, visa centre or government.`] },
    { h: "Other agencies", p: ["Mentions of other agencies are neutral descriptions based on public information. Trademarks belong to their owners."] },
    { h: "Exchange rates", p: ["PKR conversions use indicative rates for guidance only; the amount charged depends on the rate on the day of payment."] },
  ],
};
