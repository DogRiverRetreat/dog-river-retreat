import Link from "next/link";
import { Suspense } from "react";
import { FaqList } from "@/components/faq";
import { PageHero, PriceRows, Section, pageMeta } from "@/components/page-blocks";
import { RequestForm } from "@/components/request-form";
import { ArrowButton, ArrowLink, Icon, Pill } from "@/components/ui";
import { cities, cityBySlug, cityTitle } from "@/lib/cities";
import { cityReviews, googleRating, reviewBadge } from "@/lib/reviews";
import { faqSchema, jsonLd, serviceSchema } from "@/lib/schema";
import { prices, site } from "@/lib/site";

export function cityMetadata(slug: string) {
  const city = cityBySlug(slug);
  return pageMeta({
    title: cityTitle(city),
    description: city.description,
    path: `/${city.slug}`,
  });
}

const sentence = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

const chip =
  "display block rounded-full border-2 border-ink bg-paper px-5 pb-2.5 pt-3.5 text-[1.25rem] text-ink transition-colors hover:bg-aqua";

/**
 * One town page. The layout is shared, but every block is filled from that
 * town's own entry in lib/cities.ts: its route, drive time, what suits the
 * distance, the airport detour and its own FAQs.
 */
export function CityPage({ slug }: { slug: string }) {
  const city = cityBySlug(slug);
  const review = cityReviews[city.slug];
  const path = `/${city.slug}`;
  const heading = cityTitle(city, true);
  const others = cities.filter((item) => item.slug !== city.slug);

  return (
    <>
      <PageHero
        pill={`${city.name}, Georgia`}
        pillTone="rust"
        title={heading}
        lead={city.lead}
        photo={city.photo}
        position={city.position}
        sticker={{ big: city.minutesShort, small: `from ${city.startPoint}` }}
      >
        <ArrowButton href="#request">Request a Stay</ArrowButton>
        <ArrowButton href="/pricing" tone="outline">
          See all rates
        </ArrowButton>
      </PageHero>

      <Section pill={`The drive from ${city.name}`} pillTone="aqua" title={city.routeTitle}>
        <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
          <div className="text-[1.2rem] leading-relaxed">
            <p>{city.route}</p>
            {site.address.showStreet ? <p className="mt-5">{city.lastLeg}</p> : null}
            <p className="mt-6 text-[1rem] text-ink/70">
              Measured from {city.startPoint}. Times are estimates without traffic, and every
              visit is by appointment only.
            </p>
          </div>
          <div className="card bg-paper p-7 lg:p-9">
            <h3 className="display text-[1.8rem]">From {city.startPoint}</h3>
            <div className="mt-6">
              <PriceRows
                rows={[
                  { label: "Drive time", price: sentence(city.minutes) },
                  { label: "Distance", price: sentence(city.miles) },
                  { label: "7:30am drop-off", price: `Leave by ${city.leaveBy}` },
                ]}
              />
            </div>
          </div>
        </div>
      </Section>

      <Section tone="sand" pill="Boarding or daycare" title={city.fitTitle}>
        <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
          <div className="space-y-5 text-[1.15rem] leading-relaxed">
            {city.fit.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="flex flex-wrap gap-x-8 gap-y-4 pt-3">
              <ArrowLink href="/dog-boarding-douglasville">How boarding works</ArrowLink>
              <ArrowLink href="/dog-daycare-douglasville">How daycare works</ArrowLink>
            </div>
          </div>
          <div className="card bg-paper p-7 lg:p-9">
            <h3 className="display text-[1.8rem]">Rates</h3>
            <div className="mt-6">
              <PriceRows
                rows={[
                  { label: "Boarding, per night", price: `$${prices.boardingNight}` },
                  { label: "Daycare, per day", price: `$${prices.daycareDay}` },
                  {
                    label: `${prices.daycarePackDays}-day daycare pack`,
                    price: `$${prices.daycarePack}`,
                  },
                  { label: "Additional sibling, boarding", price: `$${prices.sibling}` },
                  { label: "Additional sibling, daycare", price: `$${prices.daycareSibling}` },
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

      <Section
        tone="ink"
        pill="Trips and flights"
        pillTone="aqua"
        title={city.tripTitle}
        intro={city.trip}
      >
        <dl className="grid gap-5 md:grid-cols-2">
          {city.tripStats.map((stat) => (
            <div key={stat.label} className="rounded-[1.75rem] border-2 border-cream/25 p-7 lg:p-9">
              <dt className="label text-[0.8rem] text-aqua">{stat.label}</dt>
              <dd className="display mt-4 text-[clamp(2.4rem,4.4vw,3.6rem)]">{stat.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-[0.95rem] text-cream/70">
          Estimates without traffic. Allow extra time at busy hours.
        </p>
      </Section>

      <Section
        pill={`${city.name} FAQs`}
        pillTone="rust"
        title={`Good to know from ${city.name}.`}
      >
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_0.44fr] lg:gap-16">
          <FaqList faqs={city.faqs} />
          <figure className="rounded-[1.75rem] border-2 border-ink bg-aqua p-8 lg:rotate-1">
            <span aria-hidden="true" className="display block h-10 text-[5.5rem] leading-[0.9] text-teal">
              “
            </span>
            <span className="mt-6 inline-block rounded-full border border-ink/30 px-3.5 py-1 text-[0.85rem] font-medium">
              {reviewBadge(review)}
            </span>
            <blockquote className="display mt-5 text-[1.35rem] leading-[1.1]">{review.text}</blockquote>
            <figcaption className="mt-7">
              <span className="block font-semibold">{review.who}</span>
              <span className="block opacity-80">{review.detail}</span>
            </figcaption>
            <ArrowLink href={googleRating.url} className="mt-6">
              {googleRating.count} reviews on Google
            </ArrowLink>
          </figure>
        </div>
      </Section>

      <section id="request" className="scroll-mt-24 bg-teal py-14 text-paper lg:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[0.75fr_1fr] lg:gap-16">
          <div>
            <Pill tone="aqua">Request a stay</Pill>
            <h2 className="display mt-7 text-[clamp(2.2rem,4.2vw,3.6rem)]">
              Book from {city.name}.
            </h2>
            <p className="mt-6 max-w-md text-xl leading-snug text-paper/90">
              Give us the basics and the dates you need. We will check availability and come back
              to you.
            </p>
            <ul className="mt-8 space-y-4 text-[1.05rem]">
              {[
                site.aggressionPolicy,
                "New dogs are evaluated before joining group play.",
                "Updated vaccine records are required.",
                `Drop-off and pickup are at the retreat, ${city.minutes} from ${city.startPoint}.`,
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
            <RequestForm town={city.name} />
          </Suspense>
        </div>
      </section>

      <Section pill="More service areas" title="Coming from somewhere else?">
        <ul className="flex flex-wrap gap-3">
          <li>
            <Link href="/dog-boarding-douglasville" className={chip}>
              Douglasville
            </Link>
          </li>
          {others.map((item) => (
            <li key={item.slug}>
              <Link href={`/${item.slug}`} className={chip}>
                {item.name}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/atlanta-transportation" className={chip}>
              Atlanta pickup
            </Link>
          </li>
        </ul>
      </Section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd([
            serviceSchema(heading, city.description, path, [city.name]),
            faqSchema(city.faqs),
          ]),
        }}
      />
    </>
  );
}
