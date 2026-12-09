import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq";
import {
  Chips,
  FeatureCards,
  NumberedSteps,
  PageHero,
  Section,
  pageMeta,
} from "@/components/page-blocks";
import { ArrowButton, ArrowLink } from "@/components/ui";
import { neighborhoods } from "@/lib/neighborhoods";
import { photos } from "@/lib/images";
import { faqSchema, jsonLd, serviceSchema } from "@/lib/schema";
import { atlantaAreas, eastAtlantaDetail, type Faq } from "@/lib/site";

const path = "/atlanta-transportation";
const description =
  "Atlanta dog boarding with pickup and drop-off. Scheduled weekday transportation from Buckhead, Sandy Springs, Brookhaven, Chastain Park, Vinings, Smyrna and East Atlanta to our 18-acre retreat in Douglasville.";

export const metadata = pageMeta({
  title: "Atlanta Dog Boarding with Pickup & Drop-Off",
  description,
  path,
});

const faqs: Faq[] = [
  {
    q: "When do pickups and drop-offs happen?",
    a: "Pickups run between 7:00 and 8:30am. Returns run between 12:30 and 2:30pm. All times are estimates and can shift with traffic and the route.",
  },
  {
    q: "Do you run transport at weekends?",
    a: "No. We do not pick up or drop off on weekends.",
  },
  {
    q: "Do I need to be home?",
    a: "No. We collect directly from your home, so we ask for a garage code, hidden key or lockbox. If you do not have one, we can supply a lockbox for $10.",
  },
  {
    q: "What if you cannot reach my dog?",
    a: "If we cannot get in within 10 minutes of arriving and cannot reach you, a late-cancellation fee applies. If we cannot complete a return within 10 minutes, your dog comes back to the retreat for the night and a night of boarding is charged. We do everything we reasonably can to avoid both.",
  },
  {
    q: "How should I get my dog ready?",
    a: "Please make sure your dog has been fed and has had a chance to go to the bathroom before pickup.",
  },
];

export default function AtlantaPage() {
  return (
    <>
      <PageHero
        pill="Atlanta pickup and drop-off"
        pillTone="teal"
        title="Atlanta dog boarding, with a ride."
        lead="Scheduled transportation for boarding customers across select Metro Atlanta neighborhoods, so you can book a countryside stay without the drive to Douglasville."
        photo={photos.doodlePair}
        position="50% 45%"
        sticker={{ big: "We do the driving.", small: "Weekdays, on a scheduled route." }}
      >
        <ArrowButton href="/contact-us?service=atlanta#request">Request a Pickup</ArrowButton>
        <ArrowButton href="/dog-boarding-douglasville" tone="outline">
          About boarding
        </ArrowButton>
      </PageHero>

      <Section
        pill="Atlanta areas we serve"
        pillTone="aqua"
        title="Seven neighborhoods on the route."
      >
        <Chips items={atlantaAreas} tone="aqua" />
        <p className="mt-8 max-w-2xl text-[1.15rem]">
          East Atlanta includes {eastAtlantaDetail}. We may also be able to accommodate nearby
          neighborhoods, depending on location and scheduling.
        </p>
        <ul className="mt-9 flex flex-wrap gap-x-8 gap-y-4">
          {neighborhoods.map((area) => (
            <li key={area.slug}>
              <ArrowLink href={`/${area.slug}`}>{area.short} pickup</ArrowLink>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="ink" pill="How transportation works" pillTone="aqua" title="Four steps, door to door.">
        <NumberedSteps
          light
          items={[
            {
              title: "Request a reservation",
              text: "Send us your boarding dates, your dog's information and your pickup location.",
            },
            {
              title: "Confirm transportation",
              text: "We coordinate pickup and return times around your reservation and our scheduled routes.",
            },
            {
              title: "Boarding at the retreat",
              text: "Your dog stays with us in Douglasville, with outdoor play, socialization and comfortable indoor accommodations.",
            },
            {
              title: "Scheduled return",
              text: "We bring your dog home at the agreed time when the stay is complete.",
            },
          ]}
        />
      </Section>

      <Section pill="Daycare from Atlanta" pillTone="rust" title="Limited daycare transportation.">
        <FeatureCards
          columns={2}
          items={[
            {
              icon: "ball",
              title: "When the route allows",
              text: "Daycare transportation may be available when it can be accommodated within our existing boarding routes.",
            },
            {
              icon: "calendar",
              title: "Arranged in advance",
              text: "Availability depends on scheduling, location and capacity, so transportation must always be booked ahead.",
            },
          ]}
        />
      </Section>

      <Section tone="sand" pill="Transport FAQs" title="The practical details.">
        <div className="max-w-4xl">
          <FaqList faqs={faqs} />
        </div>
      </Section>

      <div className="pt-14 lg:pt-20">
        <CtaBand
          title="Need a ride to the retreat?"
          text="Send us your neighborhood and boarding dates and we will let you know what the route can do."
        />
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd([
            serviceSchema("Atlanta dog boarding with pickup and drop-off", description, path),
            faqSchema(faqs),
          ]),
        }}
      />
    </>
  );
}
