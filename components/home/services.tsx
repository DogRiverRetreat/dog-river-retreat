import Link from "next/link";
import { Frame } from "@/components/photo";
import { ArrowButton, ArrowLink, Icon, IconBadge, Pill, type IconName } from "@/components/ui";
import { photos, type Photo } from "@/lib/images";
import { prices } from "@/lib/site";

const services: {
  title: string;
  text: string;
  href: string;
  icon: IconName;
  photo: Photo;
  position: string;
  tone: string;
  badge: string;
}[] = [
  {
    title: "Boarding",
    text: "Overnight stays with supervised outdoor play all day and a cozy indoor stall at night.",
    href: "/dog-boarding-douglasville",
    icon: "moon",
    photo: photos.sunRoll,
    position: "50% 70%",
    tone: "bg-paper",
    badge: "bg-ink text-aqua",
  },
  {
    title: "Daycare",
    text: "Outdoor play days in two large fenced fields, with exercise and friends to match.",
    href: "/dog-daycare-douglasville",
    icon: "ball",
    photo: photos.labsSmiling,
    position: "50% 55%",
    tone: "bg-teal text-paper",
    badge: "bg-ink text-aqua",
  },
  {
    title: "Atlanta Pickup",
    text: "Scheduled boarding pickup and drop-off for select Atlanta neighborhoods.",
    href: "/atlanta-transportation",
    icon: "van",
    photo: photos.doodlePair,
    position: "50% 45%",
    tone: "bg-aqua",
    badge: "bg-ink text-aqua",
  },
];

export function Services() {
  return (
    <section id="services" className="shell scroll-mt-24 py-14 lg:py-20">
      <Pill>What we do</Pill>
      <div className="mt-7 flex flex-wrap items-end justify-between gap-6">
        <h2 className="display max-w-3xl text-[clamp(2.4rem,4.6vw,4rem)]">
          Three ways to have a very good stay.
        </h2>
        <ArrowLink href="/pricing" className="mb-2">
          All rates
        </ArrowLink>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3 lg:mt-12">
        {services.map((service) => (
          <Link
            key={service.title}
            href={service.href}
            className={`card group flex flex-col p-3.5 transition-transform duration-200 hover:-translate-y-1.5 ${service.tone}`}
          >
            <Frame
              photo={service.photo}
              position={service.position}
              className="aspect-[1.18] rounded-[1.25rem]"
            />
            <div className="flex flex-1 flex-col px-3 pb-4 pt-7">
              <div className="flex items-center justify-between gap-4">
                <h3 className="display text-[2.1rem]">{service.title}</h3>
                <IconBadge name={service.icon} className={service.badge} />
              </div>
              <p className="mt-4 text-[1.05rem] leading-snug opacity-90">{service.text}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

const rates: {
  tag: string;
  title: string;
  price: string;
  text: string;
  meta: string;
  href: string;
  photo: Photo;
  position: string;
}[] = [
  {
    tag: "Boarding",
    title: "Overnight Boarding",
    price: `$${prices.boardingNight} per night`,
    text: `Play outside all day, sleep indoors at night. Additional siblings are $${prices.sibling} each.`,
    meta: "Overnight",
    href: "/dog-boarding-douglasville",
    photo: photos.sleepingQuarters,
    position: "50% 50%",
  },
  {
    tag: "Daycare",
    title: "Daycare Day",
    price: `$${prices.daycareDay} per day`,
    text: `A full day of supervised outdoor play and exercise. Additional siblings are $${prices.daycareSibling} each.`,
    meta: "7:30am to 7:30pm",
    href: "/dog-daycare-douglasville",
    photo: photos.spottedDog,
    position: "50% 35%",
  },
  {
    tag: "Daycare",
    title: "10-Day Pack",
    price: `$${prices.daycarePack}`,
    text: `Ten daycare days paid up front. That works out at $${prices.daycarePack / prices.daycarePackDays} a day for regulars.`,
    meta: `${prices.daycarePackDays} daycare days`,
    href: "/pricing",
    photo: photos.sniffingPair,
    position: "50% 45%",
  },
  {
    tag: "Add-on",
    title: "Private Leash Walk",
    price: `$${prices.walk} per walk`,
    text: "One-on-one time on leash around the property. Add it to any stay or daycare day.",
    meta: `${prices.walkMinutes} minutes`,
    href: "/pricing",
    photo: photos.doodleTrot,
    position: "50% 60%",
  },
];

export function Rates() {
  return (
    <section className="shell py-14 lg:py-24">
      <Pill tone="rust">Retreat rates</Pill>
      <div className="mt-7 flex flex-wrap items-end justify-between gap-6">
        <h2 className="display max-w-3xl text-[clamp(2.4rem,4.6vw,4rem)]">
          Simple rates. Posted up front.
        </h2>
        <ArrowButton href="/pricing" tone="outline">
          See all pricing
        </ArrowButton>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 xl:grid-cols-4">
        {rates.map((rate) => (
          <Link
            key={rate.title}
            href={rate.href}
            className="card group flex flex-col bg-paper p-3 transition-transform duration-200 hover:-translate-y-1.5"
          >
            <div className="relative">
              <Frame
                photo={rate.photo}
                position={rate.position}
                sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="aspect-[1.18] rounded-[1.15rem]"
              />
              <span className="label absolute left-3 top-3 -rotate-3 rounded-full bg-aqua px-3.5 pb-1.5 pt-2 text-[0.72rem]">
                {rate.tag}
              </span>
              <span className="absolute bottom-3 right-3 rounded-full bg-teal px-4 py-2 text-[0.95rem] font-semibold text-paper">
                {rate.price}
              </span>
            </div>
            <div className="flex flex-1 flex-col px-2.5 pb-2 pt-6">
              <h3 className="display text-[1.55rem]">{rate.title}</h3>
              <p className="mt-3 flex-1 text-[0.98rem] leading-snug text-ink/80">{rate.text}</p>
              <div className="mt-5 flex items-center justify-between border-t border-ink/20 pt-4">
                <span className="flex items-center gap-2 text-[0.92rem] font-medium">
                  <Icon name="clock" className="size-4" />
                  {rate.meta}
                </span>
                <span className="grid size-10 place-items-center rounded-full bg-ink text-aqua transition-transform duration-200 group-hover:rotate-45">
                  <Icon name="arrow" className="size-4" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <p className="mt-8 flex items-center gap-3 font-medium">
        <Icon name="medal" className="size-6 shrink-0 text-rust" />
        Veterans and first responders receive a {prices.discountPercent}% discount.
      </p>
    </section>
  );
}
