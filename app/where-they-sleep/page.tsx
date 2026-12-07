import { CtaBand } from "@/components/cta-band";
import { FeatureCards, PageHero, Section, pageMeta } from "@/components/page-blocks";
import { Frame } from "@/components/photo";
import { ArrowButton } from "@/components/ui";
import { photos } from "@/lib/images";

export const metadata = pageMeta({
  title: "Where They Sleep",
  description:
    "Dog boarding accommodations at Dog River Retreat: a heated and cooled sleeping area with custom-built wooden stalls, larger stalls for siblings and a door straight onto a fenced play area.",
  path: "/where-they-sleep",
});

export default function SleepPage() {
  return (
    <>
      <PageHero
        pill="Where they sleep"
        pillTone="aqua"
        title="A cozy place to rest after play."
        lead="After a day in the fields, boarders settle into a converted sleeping area on our 18-acre property, designed for comfort in every season."
        photo={photos.stallWithLab}
        position="50% 60%"
        sticker={{ big: "Heated and cooled.", small: "Comfortable all year." }}
      >
        <ArrowButton href="/contact-us?service=boarding#request">Request Boarding</ArrowButton>
        <ArrowButton href="/dog-boarding-douglasville" tone="outline">
          About boarding
        </ArrowButton>
      </PageHero>

      <Section pill="The sleeping quarters" title="Custom-built, with room to stretch.">
        <FeatureCards
          columns={4}
          items={[
            {
              icon: "moon",
              title: "Custom wooden stalls",
              text: "Each stall is custom-built, with ample room for a dog to move freely.",
            },
            {
              icon: "dogs",
              title: "Sibling suites",
              text: "Sibling pairs share a larger stall, so housemates stay together.",
            },
            {
              icon: "clock",
              title: "Heating and cooling",
              text: "The enclosed space has effective heating and cooling for year-round comfort.",
            },
            {
              icon: "fence",
              title: "Straight out to play",
              text: "An exterior door opens directly onto a fenced-in play area.",
            },
          ]}
        />
      </Section>

      <Section tone="sand" pill="Take a look" pillTone="teal" title="Inside the quarters.">
        <div className="grid gap-5 md:grid-cols-3">
          <Frame
            photo={photos.sleepingQuarters}
            sizes="(min-width: 768px) 66vw, 100vw"
            className="card aspect-[1.3] rounded-[1.75rem] md:col-span-2 md:aspect-auto"
          />
          <Frame
            photo={photos.stallDoors}
            className="card aspect-[0.8] rounded-[1.75rem]"
          />
        </div>
      </Section>

      <div className="pt-14 lg:pt-20">
        <CtaBand
          title="Book a cozy stall."
          text="Tell us your dates and a little about your dog, and we will check availability."
        />
      </div>
    </>
  );
}
