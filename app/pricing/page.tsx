import { CtaBand } from "@/components/cta-band";
import { FeatureCards, PageHero, PriceRows, Section, pageMeta } from "@/components/page-blocks";
import { ArrowButton, Icon } from "@/components/ui";
import { photos } from "@/lib/images";
import { prices, site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Dog Boarding & Daycare Prices in Douglasville, GA",
  description: `Dog boarding is $${prices.boardingNight} per night and daycare is $${prices.daycareDay} per day at Dog River Retreat in Douglasville, GA. ${prices.daycarePackDays}-day daycare package $${prices.daycarePack}. ${prices.discountPercent}% off for veterans and first responders.`,
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <>
      <PageHero
        pill="Retreat rates"
        pillTone="rust"
        title="Daycare and boarding rates."
        lead="Straightforward pricing for overnight boarding, local daycare and private walks, with a discount for those who serve."
        photo={photos.spottedDog}
        position="50% 35%"
        sticker={{
          big: `${prices.discountPercent}% off.`,
          small: "For veterans and first responders.",
        }}
      >
        <ArrowButton href="/contact-us#request">Request a Stay</ArrowButton>
      </PageHero>

      <Section pill="Boarding" title="Overnight boarding">
        <div className="max-w-4xl">
          <PriceRows
            rows={[
              {
                label: "Boarding, per night",
                price: `$${prices.boardingNight}`,
                note: "Supervised outdoor play by day, an indoor stall at night.",
              },
              {
                label: "Each additional sibling, per night",
                price: `$${prices.sibling}`,
                note: "Dogs from the same household.",
              },
              {
                label: "Return day",
                price: `$${prices.returnDayFee}`,
                note: "Return is in the afternoon, so your dog spends the return day in daycare.",
              },
            ]}
          />
        </div>
      </Section>

      <Section tone="sand" pill="Daycare" pillTone="teal" title="Local daycare">
        <div className="max-w-4xl">
          <PriceRows
            rows={[
              {
                label: "Daycare, per day",
                price: `$${prices.daycareDay}`,
                note: "Appointment only, 7:30am to 7:30pm.",
              },
              {
                label: "Each additional sibling, per day",
                price: `$${prices.daycareSibling}`,
              },
              {
                label: `${prices.daycarePackDays}-day daycare package`,
                price: `$${prices.daycarePack}`,
                note: `Works out at $${prices.daycarePack / prices.daycarePackDays} a day.`,
              },
            ]}
          />
        </div>
      </Section>

      <Section pill="Extras" pillTone="aqua" title="Add to any stay">
        <div className="max-w-4xl">
          <PriceRows
            rows={[
              {
                label: `Private leash walk, ${prices.walkMinutes} minutes`,
                price: `$${prices.walk}`,
                note: "A one-on-one walk on leash around the property.",
              },
              {
                label: "Exit bath",
                price: `$${prices.exitBath}`,
                note: "A bath before your dog heads home.",
              },
            ]}
          />
          <p className="mt-8 flex items-center gap-3 text-[1.15rem] font-semibold">
            <Icon name="medal" className="size-7 shrink-0 text-rust" />
            Veterans and first responders receive a {prices.discountPercent}% discount.
          </p>
        </div>
      </Section>

      <Section tone="ink" pill="How to pay" pillTone="aqua" title="Venmo and PayPal are easiest.">
        <FeatureCards
          items={[
            {
              icon: "phone",
              title: "Venmo",
              text: "Send to @cgatzman.",
            },
            {
              icon: "mail",
              title: "PayPal",
              text: `Send to ${site.email}.`,
            },
            {
              icon: "clipboard",
              title: "Cash or check",
              text: "Hand it to us at pickup. Checks are made out to Dog River Retreat.",
            },
          ]}
        />
        <p className="mt-10 max-w-3xl text-[1.15rem] text-cream/85">
          We kindly ask that all daycare and boarding payments are made up front, before your dog
          is scheduled for pickup. We may check on payment at pickup as a final reminder.
        </p>
      </Section>

      <Section pill="Policies" pillTone="rust" title="The small print, in plain words.">
        <FeatureCards
          items={[
            {
              icon: "calendar",
              title: "By appointment",
              text: "Every visit, drop-off and pickup is scheduled in advance.",
            },
            {
              icon: "clock",
              title: "24 hours' notice",
              text: "Late cancellations are charged $40 for daycare or $60 for boarding, so we can offer the spot to another family.",
            },
            {
              icon: "check",
              title: "Paid before pickup",
              text: "All services are paid in full before your dog heads home.",
            },
          ]}
        />
      </Section>

      <CtaBand />
    </>
  );
}
