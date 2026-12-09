import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { Chips, FeatureCards, PageHero, Section, pageMeta } from "@/components/page-blocks";
import { ArrowButton, ArrowLink, Icon } from "@/components/ui";
import { cities } from "@/lib/cities";
import { neighborhoods } from "@/lib/neighborhoods";
import { photos } from "@/lib/images";
import { atlantaAreas } from "@/lib/site";

/** Douglasville is the home page for boarding. The other towns each have their own page. */
const towns = [
  {
    name: "Douglasville",
    href: "/dog-boarding-douglasville",
    note: "Our home base. About 16 minutes from downtown Douglasville.",
  },
  ...cities.map((city) => ({
    name: city.name,
    href: `/${city.slug}`,
    note: `${city.minutes.charAt(0).toUpperCase()}${city.minutes.slice(1)} away`,
  })),
];

export const metadata = pageMeta({
  title: "Dog Boarding & Daycare Service Areas",
  description:
    "Dog River Retreat in Douglasville, GA serves Douglasville, Villa Rica, Carrollton, Winston, Lithia Springs, Temple and Bremen, with scheduled boarding pickup from select Atlanta neighborhoods.",
  path: "/service-areas",
});

export default function ServiceAreasPage() {
  return (
    <>
      <PageHero
        pill="Service areas"
        title="Serving West Georgia and Metro Atlanta."
        lead="We are based in Douglasville, Georgia, with boarding and daycare for local customers and scheduled boarding transportation for select Atlanta neighborhoods."
        photo={photos.doodleShade}
        position="50% 50%"
      >
        <ArrowButton href="/contact-us#request">Request a Stay</ArrowButton>
      </PageHero>

      <Section
        pill="Local boarding and daycare"
        pillTone="aqua"
        title="Drop off at the retreat."
        intro="Local customers schedule their own drop-off and pickup at our Douglasville facility. Both overnight boarding and daycare are available."
      >
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {towns.map((town, index) => (
            <li key={town.href} className={index === 0 ? "sm:col-span-2 lg:col-span-3" : ""}>
              <Link
                href={town.href}
                className={`card group flex h-full items-center justify-between gap-4 p-6 transition-colors ${
                  index === 0 ? "bg-aqua hover:bg-paper" : "bg-paper hover:bg-aqua"
                }`}
              >
                <span>
                  <span className="display block text-[1.6rem]">{town.name}</span>
                  <span className="mt-1 block text-ink/75">{town.note}</span>
                </span>
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-aqua transition-transform duration-200 group-hover:rotate-45">
                  <Icon name="arrow" className="size-4" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-2xl text-ink/70">
          Drive times are estimates without traffic, measured from each town center. We also
          welcome dogs from the surrounding West Georgia communities.
        </p>
        <div className="mt-8 flex flex-wrap gap-8">
          <ArrowLink href="/dog-boarding-douglasville">Dog boarding</ArrowLink>
          <ArrowLink href="/dog-daycare-douglasville">Dog daycare</ArrowLink>
        </div>
      </Section>

      <Section
        tone="teal"
        pill="Atlanta boarding transportation"
        pillTone="aqua"
        title="Or let us collect."
        intro="Scheduled boarding pickup and drop-off run in these neighborhoods. Limited daycare transportation may also be available along our Atlanta routes."
      >
        <Chips items={atlantaAreas} tone="aqua" />
        <ul className="mt-9 flex flex-wrap gap-3">
          {neighborhoods.map((area) => (
            <li key={area.slug}>
              <Link
                href={`/${area.slug}`}
                className="block rounded-full border-2 border-cream px-5 py-2.5 font-semibold transition-colors hover:bg-cream hover:text-ink"
              >
                {area.short} pickup
              </Link>
            </li>
          ))}
        </ul>
        <ArrowButton href="/atlanta-transportation" tone="cream" className="mt-9">
          How Atlanta pickup works
        </ArrowButton>
      </Section>

      <Section pill="Our location" pillTone="rust" title="Eighteen acres in Douglasville.">
        <FeatureCards
          columns={2}
          items={[
            {
              icon: "pin",
              title: "Douglasville, Georgia",
              text: "Our 18-acre facility is in Douglasville. All visits, drop-offs and pickups are by appointment only.",
            },
            {
              icon: "mail",
              title: "Outside our listed areas?",
              text: "Contact us with your location and requested dates and we will talk through what is possible.",
            },
          ]}
        />
      </Section>

      <CtaBand />
    </>
  );
}
