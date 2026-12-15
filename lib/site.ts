/**
 * Business facts for Dog River Retreat.
 *
 * Everything here comes from the current dogriverretreat.com (pages and the
 * three client PDFs) as of December 2026. See PLAN.md for the open questions
 * the owner still needs to answer.
 */

/** Breeds the owner does not accept, as listed by the owner (December 2026). */
export const restrictedBreeds =
  "pit bull types (including American Pit Bull Terriers and American Staffordshire Terriers), Rottweilers, German Shepherds, Doberman Pinschers, Cane Corsos, Chow Chows, Akitas, Alaskan Malamutes and Perro de Presa Canarios";

const aggressionPolicy = `We do not accept aggressive dogs or restricted breeds: ${restrictedBreeds}.`;

export const site = {
  name: "Dog River Retreat",
  legalName: "Dog River Retreat, LLC",
  /** Owner's policy, shown on the booking, boarding and daycare pages. */
  aggressionPolicy,
  /** The live domain. Canonical URLs point here so the preview never competes with it. */
  url: "https://dogriverretreat.com",
  tagline: "We let dogs be dogs.",
  description:
    "Veteran-owned dog boarding and daycare on 18 countryside acres in Douglasville, GA. Two large fenced play fields, cozy indoor stalls, and boarding pickup from select Atlanta neighborhoods.",

  phone: "404-242-0969",
  // Texts only: Cruise silences calls because of spam, and calls back when needed.
  phoneHref: "sms:+14042420969",
  email: "Cruise@dogriverretreat.com",

  owner: "Cruise Gatzman",
  ownerRole: "Owner and operator, USMC veteran",
  founded: 2019,

  address: {
    /** Confirmed by the owner in December 2026 for publishing (PLAN.md open question 1). */
    street: "1171 Mann Rd",
    showStreet: true,
    city: "Douglasville",
    region: "GA",
    postalCode: "30134",
    country: "US",
  },

  /** Confirmed by the owner in December 2026. */
  hours: "7:30am to 7:30pm, by appointment only",

  social: {
    instagram: "https://www.instagram.com/dogriverretreat",
    facebook: "https://www.facebook.com/124004719004049",
  },

  /**
   * Search engines stay out until launch. Set NEXT_PUBLIC_SITE_INDEXABLE=true
   * on the production domain when the site replaces the GoDaddy one.
   */
  indexable: process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true",
} as const;

export const prices = {
  boardingNight: 60,
  daycareDay: 35,
  sibling: 30,
  daycareSibling: 25,
  daycarePack: 300,
  daycarePackDays: 10,
  walk: 15,
  walkMinutes: 20,
  returnDayFee: 30,
  exitBath: 30,
  /** Round-trip Atlanta pickup fee per stay. 0 means included in the nightly rate. */
  atlantaTransport: 0,
  discountPercent: 10,
} as const;

export const localTowns = [
  "Douglasville",
  "Villa Rica",
  "Carrollton",
  "Winston",
  "Lithia Springs",
  "Temple",
  "Bremen",
] as const;

export const atlantaAreas = [
  "Buckhead",
  "Sandy Springs",
  "Brookhaven",
  "Chastain Park",
  "Vinings",
  "Smyrna",
  "East Atlanta",
] as const;

export const eastAtlantaDetail =
  "Ponce City, Grant Park, Poncey-Highland, Kirkwood and East Lake";

/**
 * Client forms, served from public/forms. Copied from the old GoDaddy site so
 * they keep working if that site's plan is cancelled.
 */
const forms = "/forms";

export const clientForms = [
  {
    title: "New dog welcome questionnaire",
    note: "One per dog. Tells us about temperament, health and habits.",
    href: `${forms}/new-client-questionnaire.pdf`,
  },
  {
    title: "Care and play waiver",
    note: "Our policies and release, signed once.",
    href: `${forms}/waiver-form.pdf`,
  },
  {
    title: "Pick-up and drop-off guide",
    note: "For Atlanta transport customers.",
    href: `${forms}/pickup-dropoff-policies.pdf`,
  },
] as const;

export const nav = [
  { label: "Boarding", href: "/dog-boarding-douglasville" },
  { label: "Daycare", href: "/dog-daycare-douglasville" },
  { label: "Atlanta Pickup", href: "/atlanta-transportation" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "Pricing", href: "/pricing" },
  { label: "Where They Sleep", href: "/where-they-sleep" },
  { label: "Gallery", href: "/photo-gallery" },
] as const;

export const requestHref = "/contact-us#request";

export type Faq = { q: string; a: string };

export const homeFaqs: Faq[] = [
  {
    q: "Do I need an appointment?",
    a: "Yes. Every visit, drop-off and pickup at the retreat is by appointment only. Daycare drop-off and pickup run from 7:30am to 7:30pm.",
  },
  {
    q: "What does my dog need before a first stay?",
    a: "Send us updated vaccine records, the new dog welcome questionnaire and the care and play waiver. Every new dog is evaluated for temperament before joining group play.",
  },
  {
    q: "Is my dog a good fit?",
    a: `The retreat is built for friendly, well-socialized dogs who enjoy playing in a group. Dogs spend their days outdoors with compatible companions, so dogs that are not comfortable around other dogs are not a fit. ${aggressionPolicy}`,
  },
  {
    q: "Can you pick my dog up in Atlanta?",
    a: "Yes, for boarding stays. We run scheduled weekday pickup and drop-off in Buckhead, Sandy Springs, Brookhaven, Chastain Park, Vinings, Smyrna and East Atlanta. Pickups run between 7:00 and 8:30am and returns between 12:30 and 2:30pm. Times are estimates and depend on the route.",
  },
  {
    q: "Where do the dogs sleep?",
    a: "In a converted, heated and cooled sleeping area with custom-built wooden stalls. Each dog has room to move freely, and sibling pairs share a larger stall. An exterior door opens onto a fenced play area.",
  },
  {
    q: "How do I pay, and what if I need to cancel?",
    a: "Venmo and PayPal are the easiest ways to pay. We also take cash and checks. Payment is due before pickup. Please give at least 24 hours' notice to cancel: late cancellations are charged $40 for daycare or $60 for boarding.",
  },
];
