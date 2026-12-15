import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq";
import {
  Chips,
  FeatureCards,
  PageHero,
  PriceRows,
  Section,
  Split,
  pageMeta,
} from "@/components/page-blocks";
import { ArrowButton, ArrowLink } from "@/components/ui";
import { photos } from "@/lib/images";
import { faqSchema, jsonLd, serviceSchema } from "@/lib/schema";
import { prices, site, type Faq } from "@/lib/site";

const path = "/dog-daycare-douglasville";
const description = `Outdoor dog daycare on 18 acres in Douglasville, GA. $${prices.daycareDay} per day or ${prices.daycarePackDays} days for $${prices.daycarePack}, with supervised play in two large fenced fields. By appointment, 7:30am to 7:30pm.`;

export const metadata = pageMeta({
  title: "Dog Daycare in Douglasville, GA",
  description,
  path,
});

const faqs: Faq[] = [
  {
    q: "How much is dog daycare?",
    a: `Daycare is $${prices.daycareDay} per day, by appointment. Additional siblings are $${prices.daycareSibling} each. A ${prices.daycarePackDays}-day package is $${prices.daycarePack}. Veterans and first responders receive ${prices.discountPercent}% off.`,
  },
  {
    q: "What are the daycare hours?",
    a: "Drop-off and pickup at the retreat run from 7:30am to 7:30pm. Both must be scheduled in advance.",
  },
  {
    q: "Which towns do daycare dogs come from?",
    a: "Douglasville, Villa Rica, Carrollton, Winston, Lithia Springs and the surrounding West Georgia communities. Local customers arrange their own drop-off and pickup.",
  },
  {
    q: "Is there daycare transport from Atlanta?",
    a: "Sometimes. Limited daycare transportation may be available in select Atlanta neighborhoods when it fits our scheduled boarding routes.",
  },
  {
    q: "What is the cancellation policy?",
    a: "Please give at least 24 hours' notice. Daycare cancelled later than that is charged a $40 fee.",
  },
];

export default function DaycarePage() {
  return (
    <>
      <PageHero
        pill="Local dog daycare"
        pillTone="aqua"
        title="Dog daycare in Douglasville, GA"
        lead="Outdoor daycare for friendly, social dogs: supervised play, exercise and socialization in large fenced fields on our 18-acre property."
        photo={photos.labsSmiling}
        position="50% 55%"
        sticker={{ big: `$${prices.daycareDay} a day.`, small: "7:30am to 7:30pm, by appointment." }}
      >
        <ArrowButton href="/contact-us?service=daycare#request">Request Daycare</ArrowButton>
        <ArrowButton href="/pricing" tone="outline">
          See all rates
        </ArrowButton>
      </PageHero>

      <Section pill="What daycare offers" title="A full day of dogs being dogs.">
        <FeatureCards
          columns={4}
          items={[
            {
              icon: "fence",
              title: "Spacious play areas",
              text: "Two large fenced fields give dogs room for exercise, running and group activities.",
            },
            {
              icon: "dogs",
              title: "Supervised socialization",
              text: "Dogs enjoy supervised play with compatible companions.",
            },
            {
              icon: "ball",
              title: "Exercise and activity",
              text: "An outdoor-focused day keeps dogs active from drop-off to pickup.",
            },
            {
              icon: "medal",
              title: "Experienced staff",
              text: "Our team focuses on a safe, organized environment for every guest.",
            },
          ]}
        />
      </Section>

      <Section tone="teal">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
          <div>
            <h2 className="display text-[clamp(2.2rem,4.2vw,3.6rem)]">
              Coming often? Buy ten days.
            </h2>
            <p className="mt-6 max-w-lg text-xl leading-snug text-paper/90">
              Regulars save with the {prices.daycarePackDays}-day package: $
              {prices.daycarePack / prices.daycarePackDays} a day instead of ${prices.daycareDay}.
            </p>
            <ArrowButton href="/contact-us?service=daycare#request" tone="aqua" className="mt-8">
              Ask about the 10-day pack
            </ArrowButton>
          </div>
          <div className="card bg-cream p-7 text-ink lg:p-9">
            <h3 className="display text-[1.8rem]">Daycare rates</h3>
            <div className="mt-6">
              <PriceRows
                rows={[
                  { label: "Per day", price: `$${prices.daycareDay}`, note: "Appointment only." },
                  { label: "Each additional sibling", price: `$${prices.daycareSibling}` },
                  {
                    label: `${prices.daycarePackDays}-day package`,
                    price: `$${prices.daycarePack}`,
                  },
                ]}
              />
            </div>
            <ArrowLink href="/pricing" className="mt-7">
              Full pricing and how to pay
            </ArrowLink>
          </div>
        </div>
      </Section>

      <Section pill="Serving local communities" pillTone="teal" title="Daycare for West Georgia dogs.">
        <Chips
          items={["Douglasville", "Villa Rica", "Carrollton", "Winston", "Lithia Springs"]}
        />
        <p className="mt-8 max-w-2xl text-[1.15rem]">
          We welcome daycare customers from these towns and the surrounding West Georgia
          communities. Local customers arrange their own drop-off and pickup at the retreat.
        </p>
        <ArrowLink href="/service-areas" className="mt-6">
          All service areas
        </ArrowLink>
      </Section>

      <Section tone="ink">
        <Split pill="Daycare requirements" pillTone="aqua" title="Is your dog a good fit?">
          <p>
            We welcome dogs who enjoy spending time outdoors and interacting with other friendly
            dogs.
          </p>
          <p>
            All dogs must meet our health and temperament requirements and be comfortable taking
            part in group play. New dogs are evaluated before they join the group.
          </p>
          <p className="font-bold text-aqua">{site.aggressionPolicy}</p>
          <p>Drop-offs and pickups must be scheduled in advance.</p>
        </Split>
      </Section>

      <Section pill="Daycare FAQs" title="Good to know before a first play day.">
        <div className="max-w-4xl">
          <FaqList faqs={faqs} />
        </div>
      </Section>

      <CtaBand
        title="Ready for a play day?"
        text="Tell us about your dog and the days you have in mind. We will confirm availability and a drop-off time."
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd([
            serviceSchema("Dog daycare in Douglasville, GA", description, path),
            faqSchema(faqs),
          ]),
        }}
      />
    </>
  );
}
