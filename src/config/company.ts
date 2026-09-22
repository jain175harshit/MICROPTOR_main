/**
 * Single source of truth for company and contact data.
 * Every phone number, email address and location on the site derives from
 * here. Do not hard-code any of these values in a page or component.
 *
 * Values marked TODO do not exist yet. Leave them null - never invent one.
 */

export const company = {
  name: 'MICROPTOR',
  legalName: 'MICROPTOR', // TODO: CONFIRM registered legal entity name
  foundingYear: 2024,

  email: {
    general: 'info@microptor.com',
    sales: 'info@microptor.com',
    careers: 'info@microptor.com',
  },

  /** display strings match the pre-rebuild site exactly; e164 drives tel: and JSON-LD */
  phone: {
    primary: { display: '+91 9374722634', e164: '+919374722634' },
    // TODO: CONFIRM - this number appeared only on the old contact page, unlabelled,
    // and in no metadata. Label it or drop it.
    secondary: { display: '+91 9824945485', e164: '+919824945485' },
  },

  location: {
    locality: 'Surat',
    region: 'Gujarat',
    country: 'IN',
    /** map pin carried across from the old contact page */
    lat: 21.1702,
    lng: 72.8311,
    /** TODO: no street address exists anywhere on the old site. Needed for LocalBusiness JSON-LD. */
    street: null as string | null,
    postalCode: null as string | null,
  },

  /** TODO: no real social profiles exist. sameAs is omitted from JSON-LD while this is empty. */
  social: [] as { name: string; url: string }[],

  /** stated on the contact page so enquirers know what to expect */
  responseTimeDays: 2,
} as const;

export const analytics = {
  ga4: 'G-WH9HXEDHS2',
} as const;

export const site = {
  url: 'https://www.microptor.com',
  titleSuffix: 'MICROPTOR',
  defaultDescription:
    'MICROPTOR builds thermal imaging drones for night and low-visibility aerial observation - industrial inspection, perimeter security and emergency response.',
} as const;

/** convenience helpers so pages never build these strings themselves */
export const mailto = (addr: string = company.email.general, subject?: string) =>
  subject ? `mailto:${addr}?subject=${encodeURIComponent(subject)}` : `mailto:${addr}`;

export const tel = (p: { e164: string }) => `tel:${p.e164}`;
