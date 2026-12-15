import Link from "next/link";
import { Suspense } from "react";
import { FaqList } from "@/components/faq";
import { PageHero, PriceRows, Section, pageMeta } from "@/components/page-blocks";
import { RequestForm } from "@/components/request-form";
import { ArrowButton, ArrowLink, Icon, Pill } from "@/components/ui";
import { neighborhoodBySlug, neighborhoods, neighborhoodTitle } from "@/lib/neighborhoods";
import { googleRating } from "@/lib/reviews";
import { faqSchema, jsonLd, serviceSchema } from "@/lib/schema";
import { prices, site } from "@/lib/site";

export function neighborhoodMetadata(slug: string) {
  const area = neighborhoodBySlug(slug);
  return pageMeta({
    title: neighborhoodTitle(area),
    description: area.description,
    path: `/${area.slug}`,
  });
}

const sentence = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

const chip =
  "display block rounded-full border-2 border-ink bg-paper px-5 pb-2.5 pt-3.5 text-[1.25rem] text-ink transition-colors hover:bg-aqua";

/**
 * One Atlanta neighborhood page for boarding with pickup. The layout is
 * shared; the route, drive time, home-access notes and FAQs come from that
 * neighborhood's entry in lib/neighborhoods.ts.
 */
export function NeighborhoodPage({ slug }: { slug: string }) {
  const area = neighborhoodBySlug(slug);
  const path = `/${area.slug}`;
  const place = area.alsoCovers ? `${area.name} and ${area.alsoCovers}` : area.name;
  const others = neighborhoods.filter((item) => item.slug !== area.slug);
  const transport =
    prices.atlantaTransport === 0 ? "Included" : `$${prices.atlantaTransport} round trip`;

  return (
    <>
      <PageHero
        pill={`${place}, Atlanta`}
        pillTone="teal"
        title={`Dog boarding for ${area.name}, with door-to-door pickup.`}
        lead={area.lead}
        photo={area.photo}
        position={area.position}
        sticker={{ big: "Mon to Fri", small: "pickup at your door" }}
      >
        <ArrowButton href="/contact-us?service=atlanta#request">Request a Pickup</ArrowButton>
        <ArrowButton href="/pricing" tone="outline">
          See all rates
        </ArrowButton>
      </PageHero>

      <Section pill="The pickup schedule" pillTone="aqua" title="Weekday mornings out, afternoons home.">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
          <div className="space-y-5 text-[1.2rem] leading-relaxed">
            <p>
              We run the {area.short} route Monday through Friday. Pickups happen between 7:00 and
              8:30am, and returns between 12:30 and 2:30pm. Times are estimates and shift with
              traffic and the route.
            </p>
            <p>
              There is no pickup or drop-off on weekends or holidays. If waiting until Monday does
              not work for your trip, you are welcome to drive out to the retreat yourself, by
              appointment.
            </p>
            <p className="text-[1rem] text-ink/70">
              Transportation is for boarding stays. Daycare rides are limited and only offered
              when they fit an existing route.
            </p>
          </div>
          <div className="card bg-paper p-7 lg:p-9">
            <h3 className="display text-[1.8rem]">At a glance</h3>
            <div className="mt-6">
              <PriceRows
                rows={[
                  { label: "Pickup days", price: "Mon to Fri" },
                  { label: "Pickup window", price: "7:00 to 8:30am" },
                  { label: "Return window", price: "12:30 to 2:30pm" },
                  { label: "Weekends and holidays", price: "No route" },
                ]}
              />
            </div>
          </div>
        </div>
      </Section>

      <Section tone="sand" pill={`Getting in, in ${area.name}`} title={area.accessTitle}>
        <div className="max-w-3xl space-y-5 text-[1.15rem] leading-relaxed">
          {area.access.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>
            Before pickup, please make sure your dog has been fed and has had a chance to go to the
            bathroom.
          </p>
        </div>
      </Section>

      <Section pill={`From ${area.name} to the retreat`} pillTone="rust" title={area.routeTitle}>
        <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
          <div className="text-[1.2rem] leading-relaxed">
            <p>{area.route}</p>
            <p className="mt-6 text-[1rem] text-ink/70">
              Measured from the center of {area.name}. Estimates without traffic.
            </p>
          </div>
          <div className="card bg-paper p-7 lg:p-9">
            <h3 className="display text-[1.8rem]">The ride</h3>
            <div className="mt-6">
              <PriceRows
                rows={[
                  { label: "Drive time", price: sentence(area.minutes) },
                  { label: "Distance", price: sentence(area.miles) },
                  { label: "Who drives", price: "We do" },
                ]}
              />
            </div>
          </div>
        </div>
      </Section>

      <Section tone="ink" pill="Why the countryside" pillTone="aqua" title={area.whyTitle}>
        <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
          <div className="space-y-5 text-[1.15rem] leading-relaxed text-cream/90">
            {area.why.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="flex flex-wrap gap-x-8 gap-y-4 pt-3">
              <ArrowLink href="/where-they-sleep">Where they sleep</ArrowLink>
              <ArrowLink href="/photo-gallery">Photo gallery</ArrowLink>
            </div>
          </div>
          <div className="card bg-paper p-7 text-ink lg:p-9">
            <h3 className="display text-[1.8rem]">Rates</h3>
            <div className="mt-6">
              <PriceRows
                rows={[
                  { label: "Boarding, per night", price: `$${prices.boardingNight}` },
                  { label: "Each additional sibling", price: `$${prices.sibling}` },
                  { label: "Pickup and drop-off", price: transport },
                ]}
              />
            </div>
            <p className="mt-5 text-ink/75">
              Veterans and first responders receive {prices.discountPercent}% off.
            </p>
            <ArrowLink href="/pricing" className="mt-6">
              Full pricing and how to pay
            </ArrowLink>
          </div>
        </div>
      </Section>

      <Section pill={`${area.short} FAQs`} pillTone="rust" title={`Good to know in ${area.name}.`}>
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_0.44fr] lg:gap-16">
          <FaqList faqs={area.faqs} />
          <div className="rounded-[1.75rem] border-2 border-ink bg-aqua p-8 lg:rotate-1">
            <p className="display text-[3.2rem] leading-none">{googleRating.stars}</p>
            <p className="mt-3 text-[1.1rem] font-semibold">
              stars from {googleRating.count} Google reviews
            </p>
            <p className="mt-4 text-ink/80">
              Read what our Atlanta and West Georgia families say about their dogs&apos; stays.
            </p>
            <ArrowLink href={googleRating.url} className="mt-6">
              Read the reviews
            </ArrowLink>
          </div>
        </div>
      </Section>

      <section id="request" className="scroll-mt-24 bg-teal py-14 text-paper lg:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[0.75fr_1fr] lg:gap-16">
          <div>
            <Pill tone="aqua">Request a pickup</Pill>
            <h2 className="display mt-7 text-[clamp(2.2rem,4.2vw,3.6rem)]">
              Book from {area.short}.
            </h2>
            <p className="mt-6 max-w-md text-xl leading-snug text-paper/90">
              Send your dates and your dog&apos;s details. We will check the route and availability
              and come back to you.
            </p>
            <ul className="mt-8 space-y-4 text-[1.05rem]">
              {[
                site.aggressionPolicy,
                "New dogs are evaluated before joining group play.",
                "Updated vaccine records are required.",
                "Add your neighborhood and any gate or building notes.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-aqua text-ink">
                    <Icon name="check" className="size-3.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[1.05rem]">
              Prefer to message?{" "}
              <a href={site.phoneHref} className="font-semibold underline underline-offset-4">
                Text {site.phone}
              </a>
            </p>
          </div>
          <Suspense fallback={<div className="card min-h-[36rem] bg-cream" aria-hidden="true" />}>
            <RequestForm initialService="atlanta" />
          </Suspense>
        </div>
      </section>

      <Section pill="More Atlanta pickup areas" title="Somewhere else in town?">
        <ul className="flex flex-wrap gap-3">
          {others.map((item) => (
            <li key={item.slug}>
              <Link href={`/${item.slug}`} className={chip}>
                {item.short}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/atlanta-transportation" className={chip}>
              All Atlanta pickup
            </Link>
          </li>
          <li>
            <Link href="/service-areas" className={chip}>
              West Georgia towns
            </Link>
          </li>
        </ul>
      </Section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd([
            serviceSchema(
              neighborhoodTitle(area),
              area.description,
              path,
              area.alsoCovers ? [area.name, area.alsoCovers] : [area.name],
            ),
            faqSchema(area.faqs),
          ]),
        }}
      />
    </>
  );
}
