// "Is the <country> visa open or not?" is one of the most searched questions for Gulf
// countries. Dated, cautious notes: press and agency reports conflict, so we say what is
// known, what is not, and where to confirm. REVIEW monthly, and change CHECKED when you do.
export const STATUS_CHECKED = "22 December 2026";
export const VISA_STATUS: Record<string, { short: string; detail: string; confirm: string }> = {
  "dubai-uae": {
    short: "Open through licensed sponsors, but approvals are uncertain",
    detail: "We found no official UAE notice suspending visit visas for Pakistani passports. During 2026, however, travel agents reported many rejections, and reports conflict on how far this has eased. Treat approval as uncertain and don't buy non-refundable tickets before the visa is issued.",
    confirm: "Confirm with ICP or GDRFA Dubai before paying.",
  },
  qatar: {
    short: "Reported open again, with conditions",
    detail: "Free entry for Pakistani passports was reported suspended from late March 2026 and restored in early November 2026. We have not found a dated official notice, so confirm before booking. A Discover Qatar hotel booking is part of the arrival route.",
    confirm: "Confirm with your airline and the Hayya platform before you fly.",
  },
  oman: {
    short: "A visa is still required for ordinary passports",
    detail: "The visa exemption signed by Oman and Pakistan on 14 October 2026 covers diplomatic, special, service and official passports only. Tourists on ordinary passports still need a visit visa, and some applicants are asked for a sponsor in Oman.",
    confirm: "Confirm eligibility on the Royal Oman Police eVisa portal before booking.",
  },
  kuwait: {
    short: "Through a sponsor in Kuwait only",
    detail: "Pakistani passports are reported to be excluded from Kuwait's tourist eVisa. The working route is a visit visa requested by a resident relative or a company in Kuwait.",
    confirm: "The sponsor confirms eligibility with Kuwait's Ministry of Interior.",
  },
  bahrain: {
    short: "Open through the eVisa portal",
    detail: "Bahrain's eVisa is available to Pakistani passport holders who apply from outside Bahrain. Each application is decided individually.",
    confirm: "Check your eligibility on the Bahrain eVisa portal first.",
  },
};
