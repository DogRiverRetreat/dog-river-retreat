/**
 * Business facts for Dog River Retreat.
 *
 * Everything here comes from the current dogriverretreat.com (pages and the
 * three client PDFs) as of December 2026. See PLAN.md for the open questions
 * the owner still needs to answer.
 */

export const site = {
  name: "Dog River Retreat",
  legalName: "Dog River Retreat, LLC",
  /** The live domain. Canonical URLs point here so the preview never competes with it. */
  url: "https://dogriverretreat.com",
  tagline: "We let dogs be dogs.",
  description:
    "Veteran-owned dog boarding and daycare on 18 countryside acres in Douglasville, GA. Two large fenced play fields, cozy indoor stalls, and boarding pickup from select Atlanta neighborhoods.",

  phone: "404-242-0969",
  phoneHref: "tel:+14042420969",
  email: "Cruise@dogriverretreat.com",

  owner: "Cruise Gatzman",
  ownerRole: "Owner and operator, USMC veteran",
  founded: 2019,

  address: {
    /**
     * PLAN.md open question 1: the owner has not confirmed that the street
     * address can be shown. Until he does, only the city is published.
     * Fill in `street` and set `showStreet` to true once confirmed.
     */
    street: "",
    showStreet: false,
    city: "Douglasville",
    region: "GA",
    postalCode: "30134",
    country: "US",
  },

  /** Homepage of the current site says 7:30am to 7:30pm. Its daycare page says 8am to 7pm. Confirm with the owner. */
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
  daycarePack: 300,
  daycarePackDays: 10,
  walk: 15,
  walkMinutes: 20,
  returnDayFee: 30,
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

/** The current site's client forms, still hosted on the GoDaddy site. */
const forms =
  "https://img1.wsimg.com/blobby/go/75f0d782-1793-4096-92b7-0ff1f8c72441/downloads";

export const clientForms = [
  {
    title: "New dog welcome questionnaire",
    note: "One per dog. Tells us about temperament, health and habits.",
    href: `${forms}/5d539874-ec5e-43c4-9466-dfd86d5ead04/New%20Client%20Questionnaire.pdf`,
  },
  {
    title: "Care and play waiver",
    note: "Our policies and release, signed once.",
    href: `${forms}/6796114c-aa3c-450b-b494-9885b5f53c87/Waiver%20Form%20.pdf`,
  },
  {
    title: "Pick-up and drop-off guide",
    note: "For Atlanta transport customers.",
    href: `${forms}/6e6b2a51-d823-4e9f-a04e-f7870dff7ff7/Pick%20up%20%26%20Drop%20Off%20Policies%20%26%20Procedures%20Form.pdf`,
  },
] as const;

export const nav = [
  { label: "Boarding", href: "/dog-boarding-douglasville" },
  { label: "Daycare", href: "/dog-daycare-douglasville" },
  { label: "Atlanta Pickup", href: "/atlanta-transportation" },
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
    a: "The retreat is built for friendly, well-socialized dogs who enjoy playing in a group. Dogs spend their days outdoors with compatible companions, so dogs that are not comfortable around other dogs are not a fit.",
  },
  {
    q: "Can you pick my dog up in Atlanta?",
    a: "Yes, for boarding stays. We run scheduled weekday pickup and drop-off in Buckhead, Sandy Springs, Brookhaven, Chastain Park, Vinings, Smyrna and East Atlanta. Pickups run between 7:00 and 8:30am and returns between 1:15 and 3:00pm. Times are estimates and depend on the route.",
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
