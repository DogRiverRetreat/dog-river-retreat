import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq";
import {
  CheckList,
  FeatureCards,
  PageHero,
  PriceRows,
  Section,
  Split,
  pageMeta,
} from "@/components/page-blocks";
import { Frame } from "@/components/photo";
import { ArrowButton, ArrowLink } from "@/components/ui";
import { photos } from "@/lib/images";
import { faqSchema, jsonLd, serviceSchema } from "@/lib/schema";
import { atlantaAreas, prices, requestHref, site, type Faq } from "@/lib/site";

const path = "/dog-boarding-douglasville";
const description = `Overnight dog boarding on 18 acres in Douglasville, GA. $${prices.boardingNight} per night with supervised outdoor play, large fenced fields and heated and cooled indoor stalls. Veteran-owned since 2019.`;

export const metadata = pageMeta({
  title: "Dog Boarding in Douglasville, GA",
  description,
  path,
});

const faqs: Faq[] = [
  {
    q: "How much does dog boarding cost?",
    a: `Boarding is $${prices.boardingNight} per night. Additional siblings from the same household are $${prices.sibling} each. A $${prices.returnDayFee} return-day fee applies, because pickup is in the afternoon and your dog spends that day in daycare. Veterans and first responders receive ${prices.discountPercent}% off.`,
  },
  {
    q: "Can my two dogs stay together?",
    a: "Yes. Siblings from the same household play together and share one of our larger stalls at night.",
  },
  {
    q: "What do you need before a first stay?",
    a: "Updated vaccine records, a new dog welcome questionnaire for each dog and a signed care and play waiver. Every new dog is evaluated for temperament before joining group play.",
  },
  {
    q: "What happens if my dog gets sick or hurt?",
    a: "We contact you, your listed veterinarian and your emergency contact first. After hours, at weekends and on holidays we use the emergency room at Carroll County Animal Hospital. If we need to drive your dog there, the charge is $25 per trip. You record your treatment wishes on the new dog questionnaire.",
  },
  {
    q: "What is the cancellation policy?",
    a: "Please give at least 24 hours' notice. Boarding cancelled later than that is charged a $60 fee, which lets us offer the spot to another family.",
  },
];

export default function BoardingPage() {
  return (
    <>
      <PageHero
        pill="Overnight boarding"
        title="Dog boarding in Douglasville, GA"
        lead="Overnight boarding with spacious outdoor play areas and comfortable indoor accommodations, built for friendly, social dogs who enjoy supervised group play."
        photo={photos.sunRoll}
        position="50% 72%"
        sticker={{ big: `$${prices.boardingNight} a night.`, small: `Siblings $${prices.sibling} each.` }}
      >
        <ArrowButton href="/contact-us?service=boarding#request">Request Boarding</ArrowButton>
        <ArrowButton href="/pricing" tone="outline">
          See all rates
        </ArrowButton>
      </PageHero>

      <Section pill="What's included" pillTone="aqua" title="Outdoors all day. Indoors at night.">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
          <CheckList
            items={[
              "Supervised outdoor play and exercise",
              "Two large fenced play fields",
              "Socialization with compatible dogs",
              "Indoor accommodations for meals and rest",
              "Options for multiple dogs from the same household",
            ]}
          />
          <div className="card bg-paper p-7 lg:p-9">
            <h3 className="display text-[1.8rem]">Boarding rates</h3>
            <div className="mt-6">
              <PriceRows
                rows={[
                  { label: "Per night", price: `$${prices.boardingNight}` },
                  { label: "Each additional sibling", price: `$${prices.sibling}` },
                  {
                    label: "Return day",
                    price: `$${prices.returnDayFee}`,
                    note: "Return is in the afternoon, so the last day is a daycare day.",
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

      <Section tone="sand" pill="Where they sleep" title="A cozy place to rest after play.">
        <div className="grid gap-6 md:grid-cols-[1.4fr_1fr]">
          <Frame
            photo={photos.sleepingQuarters}
            sizes="(min-width: 768px) 55vw, 100vw"
            className="card aspect-[1.45] rounded-[1.75rem]"
          />
          <Frame
            photo={photos.stallWithLab}
            position="50% 60%"
            sizes="(min-width: 768px) 40vw, 100vw"
            className="card aspect-[1.45] rounded-[1.75rem] md:aspect-auto"
          />
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
          <p className="max-w-2xl text-[1.15rem]">
            Boarders sleep in a converted, heated and cooled space with custom-built wooden
            stalls. Each dog has room to move freely, and sibling pairs get a larger stall.
          </p>
          <ArrowButton href="/where-they-sleep" tone="dark">
            Where they sleep
          </ArrowButton>
        </div>
      </Section>

      <Section pill="Getting here" pillTone="teal" title="Drop off locally, or let us collect.">
        <FeatureCards
          columns={2}
          items={[
            {
              icon: "pin",
              title: "Local drop-off and pickup",
              text: "Customers in Douglasville, Villa Rica, Carrollton and surrounding communities drop off and pick up directly at the retreat, by appointment.",
            },
            {
              icon: "van",
              title: "Atlanta customers",
              text: `We run scheduled boarding transportation in ${atlantaAreas.slice(0, -1).join(", ")} and ${atlantaAreas.at(-1)}.`,
            },
          ]}
        />
      </Section>

      <Section tone="ink">
        <Split pill="Boarding requirements" pillTone="aqua" title="Is your dog a good fit?">
          <p>
            Our boarding program is designed for friendly, social dogs who are comfortable
            interacting with other dogs. Guests spend their days outdoors in a group, so it suits
            dogs who thrive in that setting.
          </p>
          <p>
            All new guests must meet our vaccination, health and temperament requirements, and
            every new dog is evaluated before joining the group.
          </p>
          <p className="font-bold text-aqua">{site.aggressionPolicy}</p>
          <p>All facility visits and drop-offs are by appointment only.</p>
          <div className="mt-8">
            <ArrowButton href={requestHref} tone="aqua">
              Check availability
            </ArrowButton>
          </div>
        </Split>
      </Section>

      <Section pill="Boarding FAQs" title="Good to know before you book.">
        <div className="max-w-4xl">
          <FaqList faqs={faqs} />
        </div>
      </Section>

      <CtaBand
        title="Ready to book a stay?"
        text="Send us your dog's details and the dates you need. We will check availability and get back to you."
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd([
            serviceSchema("Dog boarding in Douglasville, GA", description, path),
            faqSchema(faqs),
          ]),
        }}
      />
    </>
  );
}
