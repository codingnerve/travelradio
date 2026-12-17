/**
 * Centralised business, contact and legal information.
 *
 * IMPORTANT: Confirm with the business owner that the company details below
 * are authorised for use on Travel Station before publishing, and confirm the
 * exact legal-entity / trading-name relationship.
 *
 * Phone and email can be overridden per environment with
 * NEXT_PUBLIC_SUPPORT_PHONE_DISPLAY, NEXT_PUBLIC_SUPPORT_PHONE_TEL and
 * NEXT_PUBLIC_SUPPORT_EMAIL.
 */

const phoneDisplay =
  process.env.NEXT_PUBLIC_SUPPORT_PHONE_DISPLAY ?? "+1 (323) 919-8710";
const phoneTel = process.env.NEXT_PUBLIC_SUPPORT_PHONE_TEL ?? "+13239198710";
const email =
  process.env.NEXT_PUBLIC_SUPPORT_EMAIL ?? "customercare@travelstation.world";

const ukPhoneDisplay = "+44 7405 292948";

export const contact = {
  phoneDisplay,
  phoneTel,
  phoneHref: `tel:${phoneTel}`,
  /** Both lines, labelled by country, for the header and footer. */
  phoneLines: [
    { country: "US", display: phoneDisplay, href: `tel:${phoneTel}` },
    { country: "UK", display: ukPhoneDisplay, href: "tel:+447405292948" },
  ],
  email,
  emailHref: `mailto:${email}`,
  whatsappHref: "https://wa.me/447405292948",
  whatsappDisplay: ukPhoneDisplay,
  whatsappLabel: "Message Travel Station Ltd on WhatsApp",
  availability: "24/7 Customer Support",
  availabilityNote:
    "Our customer support line is available around the clock. Enquiries submitted online are reviewed by the support team and answered as soon as possible.",
} as const;

export const company = {
  legalName: "Travel Station Ltd",
  tradingName: "Travel Station",
  registrationNumber: "17044528",
  addressLines: [
    "61 Blandford Waye",
    "Hayes, Middlesex UB4 0PB",
    "United Kingdom",
  ],
  addressInline: "61 Blandford Waye, Hayes, Middlesex UB4 0PB, United Kingdom",
  copyrightYear: 2026,
} as const;
