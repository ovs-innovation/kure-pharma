export const POLICY_LINKS = [
  { id: "privacy-policy", href: "/privacy-policy", label: "Privacy Policy" },
  { id: "terms-and-conditions", href: "/terms-and-conditions", label: "Terms & Conditions" },
  { id: "shipping-policy", href: "/shipping-policy", label: "Shipping Policy" },
  { id: "return-and-refund-policy", href: "/return-and-refund-policy", label: "Return & Refund Policy" },
  { id: "legal-disclaimer", href: "/legal-disclaimer", label: "Legal Disclaimer" },
];

import { KURE_ADDRESS_WITH_COUNTRY } from "./kureContactInfo";

export const KURE_POLICY_CONTACT = {
  company: "Kure Pharma",
  website: "kurepharma.com",
  phone: "+91 99119 72234",
  email: "Kure.export@gmail.com",
  address: KURE_ADDRESS_WITH_COUNTRY,
  cities:
    "Noida, Delhi NCR, Mumbai, Lucknow, Kolkata, Patna, Chandigarh & Pan-India",
};

export const flattenPolicySections = (sections = []) => {
  const blocks = [];

  sections.forEach((section) => {
    if (section.title) {
      blocks.push({
        type: "heading",
        text: section.title,
        id: section.id,
        badge: section.badge,
      });
    }

    if (section.callout) {
      blocks.push({ type: "callout", text: section.callout });
    }

    section.paragraphs?.forEach((text) => {
      if (text) blocks.push({ type: "paragraph", text });
    });

    if (section.link) {
      blocks.push({
        type: "link",
        prefix: section.linkPrefix || "",
        href: section.link.href,
        label: section.link.label,
      });
    }

    if (section.list?.length) {
      blocks.push({ type: "list", items: section.list.filter(Boolean) });
    }

    section.paragraphsAfter?.forEach((text) => {
      if (text) blocks.push({ type: "paragraph", text });
    });
  });

  return blocks;
};

export const getPrivacyPolicySections = (t) => [
  { paragraphs: [t("privacy-s1-p1"), t("privacy-s1-p2")] },
  {
    title: t("privacy-s2-title"),
    paragraphs: [t("privacy-s2-p1"), t("privacy-s2-p2")],
    list: [t("privacy-s2-l1"), t("privacy-s2-l2"), t("privacy-s2-l3"), t("privacy-s2-l4")],
  },
  { title: t("privacy-s3-title"), paragraphs: [t("privacy-s3-p1")] },
  { title: t("privacy-s4-title"), paragraphs: [t("privacy-s4-p1")] },
  { title: t("privacy-s5-title"), paragraphs: [t("privacy-s5-p1")] },
  { title: t("privacy-s6-title"), paragraphs: [t("privacy-s6-p1")] },
  { title: t("privacy-s7-title"), paragraphs: [t("privacy-s7-p1")] },
  { title: t("privacy-s8-title"), paragraphs: [t("privacy-s8-p1")] },
  { title: t("privacy-s9-title"), paragraphs: [t("privacy-s9-p1")] },
  { title: t("privacy-s10-title"), paragraphs: [t("privacy-s10-p1")] },
  { title: t("privacy-s11-title"), paragraphs: [t("privacy-s11-p1"), t("privacy-s11-p2")] },
];

export const getTermsPolicySections = (t) => [
  {
    id: "acceptance-of-terms",
    badge: "Statutory Agreement",
    title: "1. Acceptance of Terms & Regulatory Agreement",
    paragraphs: [
      t("terms-s1-p1") ||
        "Your access to and use of the website www.kurepharma.com (\"Website\") is subject to these Terms and Conditions (\"Terms\"), which may be updated by Kure Pharma from time to time. By accessing, browsing, or placing orders through this Website, you acknowledge that you have read, understood, and agreed to be bound by these Terms, our Privacy Policy, Shipping Policy, Return & Refund Policy, and Legal Disclaimer.",
      t("terms-s1-p2") ||
        "The Website is owned and operated by Kure Pharma, a government-approved pharmaceutical wholesaler and distributor based in New Delhi, India, serving hospitals, pharmacies, clinics, oncology daycares, and healthcare institutions across India since 2016.",
    ],
  },
  {
    id: "nature-of-services",
    badge: "Wholesale & Distribution",
    title: "2. Nature of Services & Wholesale Distribution",
    paragraphs: [
      t("terms-s2-p1") ||
        "Kure Pharma is a licensed pharmaceutical wholesaler and distributor of prescription medicines, oncology drugs, critical care medicines, HIV medicines, nephrology medicines, imported specialty medicines, and related medical supplies. Product availability, pricing, and supply are strictly subject to valid prescriptions, institutional drug licences (Form 20B / Form 21B), stock availability, and applicable Indian regulations including CDSCO and the Drugs & Cosmetics Act, 1940 and Rules 1945.",
    ],
    callout:
      "Notice: All supplies are restricted to legitimate healthcare entities, registered medical practitioners, licensed retail pharmacies, and verified institutional procurers.",
  },
  {
    id: "prescription-compliance",
    badge: "Regulatory Compliance",
    title: "3. Prescription & Regulatory Compliance",
    paragraphs: [
      t("terms-s3-p1") ||
        "Where applicable, supply of prescription-only medicines (including Schedule H, H1, and specialty drugs) requires a valid prescription from a registered medical practitioner and legitimate institutional identification. You acknowledge and agree that:",
    ],
    list: [
      t("terms-s3-l1") ||
        "It is your responsibility to provide accurate prescription and licence details.",
      t("terms-s3-l2") ||
        "Substitute or generic dispensing is permitted only where allowed by the prescriber or applicable law.",
      t("terms-s3-l3") ||
        "Kure Pharma may refuse or cancel orders that do not meet regulatory requirements.",
      "Dispensing records are maintained in accordance with the statutory mandates of the Drugs and Cosmetics Rules, 1945.",
    ],
  },
  {
    id: "cold-chain-storage",
    badge: "Cold Chain Integrity",
    title: "4. Cold-Chain Integrity & Temperature-Controlled Handling",
    paragraphs: [
      "Specialty pharmaceuticals, oncology injectables, monoclonal antibodies, and biologics require strict cold-chain maintenance (+2°C to +8°C or specialized frozen conditions) from manufacturer warehouse to handover.",
      "Kure Pharma utilizes validated thermal shipper boxes, phase-change materials, and calibrated digital temperature loggers for temperature-sensitive consignments across pan-India routes.",
    ],
    list: [
      "Consignees must inspect temperature monitoring indicators immediately upon parcel receipt.",
      "Consignees must transfer received cold-chain products into calibrated pharmaceutical refrigeration units without delay.",
      "Any discrepancy in temperature loggers must be reported in writing within 24 hours of delivery.",
    ],
    callout:
      "Because cold-chain stability cannot be monitored post-delivery, temperature-sensitive pharmaceuticals are strictly non-returnable once accepted.",
  },
  {
    id: "medical-disclaimers",
    badge: "Statutory Disclaimer",
    title: "5. Medical Advice Disclaimer",
    paragraphs: [
      t("terms-s4-p1") ||
        "All information on this Website is intended solely for general reference and institutional awareness. It does not constitute medical advice, diagnosis, treatment recommendation, or clinical endorsement.",
      t("terms-s4-p2") ||
        "Kure Pharma does not practice medicine or offer healthcare services. Patients and caregivers must consult a licensed oncologist, physician, or qualified medical specialist prior to purchasing or consuming any medicine. Website content is provided on an 'as is' and 'as available' basis.",
    ],
  },
  {
    id: "orders-pricing-payment",
    badge: "Commercial Terms",
    title: "6. Orders, Institutional Pricing & Payment Terms",
    paragraphs: [
      t("terms-s5-p1") ||
        "All prices are listed in Indian Rupees (INR) and are exclusive of applicable GST unless explicitly stated otherwise. Wholesale quotes and product prices are subject to revision without prior notice based on manufacturer adjustments and statutory DPCO/NPPA ceiling revisions.",
      "We reserve the right to decline or cancel orders in cases of inventory shortage, typographical pricing errors, fraudulent transactions, or regulatory compliance failures.",
    ],
    list: [
      "Payment terms (Advance RTGS/NEFT, UPI, Verified Bank Transfer, or Institutional Credit) must be satisfied according to formal quotation invoices.",
      "GST tax invoices with batch numbers, expiry dates, and manufacturer details accompany every shipment.",
      "Institutional orders under hospital rate contracts are governed by specific commercial agreements.",
    ],
  },
  {
    id: "account-acceptable-use",
    badge: "User Conduct",
    title: "7. Account Security & Acceptable Use",
    paragraphs: [
      t("terms-s6-p1") ||
        "Users and institutional buyers are responsible for maintaining the confidentiality of their login credentials, procurement dashboards, and purchase history. You agree not to misuse the Website, attempt unauthorized server access, engage in web scraping or automated data extraction, or introduce malicious scripts.",
    ],
  },
  {
    id: "intellectual-property",
    badge: "Proprietary Rights",
    title: "8. Intellectual Property & Trademarks",
    paragraphs: [
      t("terms-s7-p1") ||
        "All brand names, product trademarks, visual assets, logos, and website layouts displayed on www.kurepharma.com are the intellectual property of Kure Pharma or their respective pharmaceutical manufacturing licensors. Reproduction, redistribution, or mirroring without explicit written authorization is strictly prohibited.",
    ],
  },
  {
    id: "privacy-policy-link",
    badge: "Data Privacy",
    title: "9. Privacy Policy & Data Protection",
    linkPrefix:
      t("terms-s8-p1") ||
      "Kure Pharma is committed to securing institutional and patient data. Your use of this Website constitutes consent to our ",
    link: { href: "/privacy-policy", label: t("terms-s8-link") || "Privacy Policy" },
    paragraphsAfter: [
      t("terms-s8-p2") ||
        " which governs our data collection, verification practices, and digital security measures.",
    ],
  },
  {
    id: "limitation-of-liability",
    badge: "Liability Scope",
    title: "10. Limitation of Liability & Force Majeure",
    paragraphs: [
      t("terms-s9-p1") ||
        "To the fullest extent permissible by applicable Indian law, Kure Pharma, its directors, employees, and logistics partners shall not be liable for any indirect, incidental, special, punitive, or consequential damages resulting from website downtime, delivery delays caused by force majeure events, or misuse of pharmaceutical products. Our maximum cumulative liability for any verified claim shall not exceed the invoice value paid for the specific order under dispute.",
    ],
  },
  {
    id: "governing-law",
    badge: "Legal Jurisdiction",
    title: "11. Governing Law & Dispute Resolution",
    paragraphs: [
      t("terms-s10-p1") ||
        "These Terms and Conditions and any transaction conducted through the Website shall be construed and governed in accordance with the laws of the Republic of India. In the event of any dispute, claim, or controversy arising out of these Terms, the competent courts located at New Delhi, India shall have exclusive jurisdiction.",
    ],
  },
  {
    id: "contact-support",
    badge: "Regulatory Contact",
    title: "12. Regulatory Grievance Officer & Contact Information",
    paragraphs: [
      t("terms-s11-p1") ||
        "For questions regarding these Terms, compliance verification, institutional vendor registration, or grievance redressal, please contact Kure Pharma:",
      t("terms-s11-p2") ||
        "Email: Kure.export@gmail.com | Phone: +91 99119 72234 | Address: Flat No 308, 3rd Floor Rakesh Deep, Commercial Plot No 11, Yusuf Sarai Community Centre, New Delhi-110049, India.",
    ],
  },
];

export const getShippingPolicySections = (t) => [
  { paragraphs: [t("shipping-s1-p1")] },
  { title: t("shipping-s2-title"), paragraphs: [t("shipping-s2-p1"), t("shipping-s2-p2")] },
  {
    title: t("shipping-s3-title"),
    paragraphs: [t("shipping-s3-p1")],
    list: [t("shipping-s3-l1"), t("shipping-s3-l2"), t("shipping-s3-l3")],
  },
  { title: t("shipping-s4-title"), paragraphs: [t("shipping-s4-p1"), t("shipping-s4-p2")] },
  { title: t("shipping-s5-title"), paragraphs: [t("shipping-s5-p1")] },
  { title: t("shipping-s6-title"), paragraphs: [t("shipping-s6-p1")] },
  { title: t("shipping-s7-title"), paragraphs: [t("shipping-s7-p1")] },
  { title: t("shipping-s8-title"), paragraphs: [t("shipping-s8-p1"), t("shipping-s8-p2")] },
];

export const getReturnRefundPolicySections = (t) => [
  { paragraphs: [t("return-s1-p1"), t("return-s1-p2")] },
  {
    title: t("return-s2-title"),
    paragraphs: [t("return-s2-p1")],
    list: [t("return-s2-l1"), t("return-s2-l2"), t("return-s2-l3"), t("return-s2-l4")],
  },
  {
    title: t("return-s3-title"),
    paragraphs: [t("return-s3-p1")],
    list: [t("return-s3-l1"), t("return-s3-l2"), t("return-s3-l3"), t("return-s3-l4")],
  },
  { title: t("return-s4-title"), paragraphs: [t("return-s4-p1"), t("return-s4-p2")] },
  { title: t("return-s5-title"), paragraphs: [t("return-s5-p1")] },
  {
    title: t("return-s6-title"),
    paragraphs: [t("return-s6-p1")],
    list: [t("return-s6-l1"), t("return-s6-l2"), t("return-s6-l3")],
  },
  { title: t("return-s7-title"), paragraphs: [t("return-s7-p1")] },
  { title: t("return-s8-title"), paragraphs: [t("return-s8-p1"), t("return-s8-p2")] },
];

export const getLegalDisclaimerSections = (t) => [
  { paragraphs: [t("disclaimer-s1-p1")] },
  { title: t("disclaimer-s2-title"), paragraphs: [t("disclaimer-s2-p1"), t("disclaimer-s2-p2")] },
  { title: t("disclaimer-s3-title"), paragraphs: [t("disclaimer-s3-p1")] },
  {
    title: t("disclaimer-s4-title"),
    paragraphs: [t("disclaimer-s4-p1")],
    list: [t("disclaimer-s4-l1"), t("disclaimer-s4-l2"), t("disclaimer-s4-l3")],
  },
  { title: t("disclaimer-s5-title"), paragraphs: [t("disclaimer-s5-p1")] },
  { title: t("disclaimer-s6-title"), paragraphs: [t("disclaimer-s6-p1")] },
  { title: t("disclaimer-s7-title"), paragraphs: [t("disclaimer-s7-p1"), t("disclaimer-s7-p2")] },
];
