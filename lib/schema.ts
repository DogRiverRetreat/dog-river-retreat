import { googleRating } from "@/lib/reviews";
import { atlantaAreas, localTowns, prices, site, type Faq } from "@/lib/site";

/** Serialise JSON-LD safely for a <script> tag. */
export function jsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function localBusinessSchema() {
  const { street, showStreet, city, region, postalCode, country } = site.address;
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    legalName: site.legalName,
    description: site.description,
    url: site.url,
    telephone: "+1-404-242-0969",
    email: site.email,
    image: `${site.url}/images/pack-looking-up.jpg`,
    logo: `${site.url}/images/logo.png`,
    priceRange: `$${prices.walk}-$${prices.boardingNight}`,
    foundingDate: String(site.founded),
    founder: { "@type": "Person", name: site.owner },
    address: {
      "@type": "PostalAddress",
      ...(showStreet && street ? { streetAddress: street } : {}),
      addressLocality: city,
      addressRegion: region,
      postalCode,
      addressCountry: country,
    },
    areaServed: [...localTowns, ...atlantaAreas].map((name) => ({
      "@type": "City",
      name: `${name}, GA`,
    })),
    hasMap: googleRating.url,
    sameAs: [site.social.instagram, site.social.facebook, googleRating.url],
    paymentAccepted: "Venmo, PayPal, Cash, Check",
    makesOffer: [
      {
        "@type": "Offer",
        name: "Overnight dog boarding",
        price: prices.boardingNight,
        priceCurrency: "USD",
        description: `Per night, per dog. Additional siblings $${prices.sibling} each.`,
      },
      {
        "@type": "Offer",
        name: "Dog daycare",
        price: prices.daycareDay,
        priceCurrency: "USD",
        description: `Per day, by appointment. Additional siblings $${prices.daycareSibling} each.`,
      },
      {
        "@type": "Offer",
        name: "10-day daycare package",
        price: prices.daycarePack,
        priceCurrency: "USD",
      },
      {
        "@type": "Offer",
        name: "Private leash walk",
        price: prices.walk,
        priceCurrency: "USD",
        description: "20-minute one-on-one walk around the property.",
      },
    ],
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

export function serviceSchema(
  name: string,
  description: string,
  path: string,
  towns: readonly string[] = localTowns,
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${site.url}${path}`,
    provider: { "@id": `${site.url}/#business` },
    areaServed: towns.map((town) => ({ "@type": "City", name: `${town}, GA` })),
  };
}
