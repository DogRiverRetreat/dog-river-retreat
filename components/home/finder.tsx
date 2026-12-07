"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowButton, Icon, Pill, type IconName } from "@/components/ui";
import { photos, type Photo } from "@/lib/images";
import { atlantaAreas, prices } from "@/lib/site";

type Need = "boarding" | "daycare" | "atlanta" | "walk";
type Dogs = "one" | "siblings";

const needs: { id: Need; title: string; note: string; icon: IconName }[] = [
  { id: "boarding", title: "A sleepover", note: "Overnight boarding", icon: "moon" },
  { id: "daycare", title: "A play day", note: "Daycare in the fields", icon: "ball" },
  { id: "atlanta", title: "A ride from Atlanta", note: "Boarding with pickup", icon: "van" },
  { id: "walk", title: "Something extra", note: "Private leash walks", icon: "tree" },
];

const dogCounts: { id: Dogs; title: string; note: string }[] = [
  { id: "one", title: "Just one", note: "A solo guest" },
  { id: "siblings", title: "Siblings", note: "Two or more from one home" },
];

type Suggestion = {
  title: string;
  price: string;
  text: string;
  photo: Photo;
  position: string;
  cta: string;
  href: string;
};

function suggest(need: Need, dogs: Dogs): Suggestion {
  const siblings = dogs === "siblings";
  const siblingPrice = ` for the first dog, plus $${prices.sibling} for each sibling`;

  switch (need) {
    case "boarding":
      return {
        title: "Overnight boarding",
        price: `$${prices.boardingNight} per night${siblings ? siblingPrice : ""}`,
        text: siblings
          ? `Siblings play outside together all day and share a larger stall at night. A $${prices.returnDayFee} return-day fee applies, because pickup is in the afternoon and they get a daycare day first.`
          : `Supervised outdoor play all day, then a heated and cooled stall at night. A $${prices.returnDayFee} return-day fee applies, because pickup is in the afternoon and your dog gets a daycare day first.`,
        photo: photos.stallWithLab,
        position: "50% 60%",
        cta: "Request boarding",
        href: "/contact-us?service=boarding#request",
      };
    case "daycare":
      return {
        title: "A daycare day",
        price: `$${prices.daycareDay} per day${siblings ? siblingPrice : ""}`,
        text: `Drop off by appointment between 7:30am and 7:30pm for a day of supervised play in the fenced fields. Coming often? The ${prices.daycarePackDays}-day pack is $${prices.daycarePack}.`,
        photo: photos.pointer,
        position: "50% 30%",
        cta: "Request daycare",
        href: "/contact-us?service=daycare#request",
      };
    case "atlanta":
      return {
        title: "Boarding with Atlanta pickup",
        price: `$${prices.boardingNight} per night${siblings ? siblingPrice : ""}`,
        text: `We collect from ${atlantaAreas.slice(0, -1).join(", ")} and ${atlantaAreas.at(-1)} on weekdays and bring your dog home when the stay is over. Send us your neighborhood and dates and we will confirm the route.`,
        photo: photos.doodleAndLab,
        position: "50% 35%",
        cta: "Request a pickup",
        href: "/contact-us?service=atlanta#request",
      };
    case "walk":
      return {
        title: "Private leash walk",
        price: `$${prices.walk} per ${prices.walkMinutes}-minute walk`,
        text: "A one-on-one walk on leash around the 18-acre property. Add it to any boarding stay or daycare day when you book.",
        photo: photos.doodleShade,
        position: "50% 55%",
        cta: "Ask about walks",
        href: "/contact-us?service=boarding#request",
      };
  }
}

function StepHeading({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <h3 className="flex items-center gap-4">
      <span className="label grid size-11 shrink-0 place-items-center rounded-full bg-aqua pt-0.5 text-sm text-ink">
        {number}
      </span>
      <span className="display text-[1.9rem] lg:text-[2.25rem]">{children}</span>
    </h3>
  );
}

function Option({
  selected,
  onSelect,
  title,
  note,
  icon,
}: {
  selected: boolean;
  onSelect: () => void;
  title: string;
  note: string;
  icon?: IconName;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`flex items-center gap-4 rounded-[1.4rem] border-2 border-ink p-4 text-left text-ink transition-all duration-200 hover:-translate-y-0.5 ${
        selected ? "bg-aqua shadow-[4px_4px_0_0_var(--color-ink)]" : "bg-paper"
      }`}
    >
      <span
        className={`grid size-12 shrink-0 place-items-center rounded-full ${
          selected ? "bg-ink text-aqua" : "bg-teal text-aqua"
        }`}
      >
        <Icon name={selected ? "check" : (icon ?? "dogs")} />
      </span>
      <span>
        <span className="display block text-[1.3rem] leading-tight">{title}</span>
        <span className="mt-0.5 block text-[0.95rem] text-ink/75">{note}</span>
      </span>
    </button>
  );
}

export function ServiceFinder() {
  const [need, setNeed] = useState<Need | null>(null);
  const [dogs, setDogs] = useState<Dogs>("one");
  const suggestion = need ? suggest(need, dogs) : null;

  return (
    <section id="finder" className="scroll-mt-20 bg-teal py-16 text-paper lg:py-24">
      <div className="shell">
        <Pill tone="aqua">Stay finder</Pill>
        <h2 className="display mt-7 max-w-3xl text-[clamp(2.4rem,4.6vw,4rem)]">
          Not sure what to book? Ask the finder.
        </h2>
        <p className="mt-6 max-w-xl text-xl leading-snug text-paper/90">
          Two quick taps to a good starting point. It is a suggestion, not a booking: we confirm
          dates and fit when you get in touch.
        </p>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1fr_1fr] lg:gap-12">
          <div className="space-y-10">
            <div>
              <StepHeading number="01">What does your dog need?</StepHeading>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {needs.map((option) => (
                  <Option
                    key={option.id}
                    selected={need === option.id}
                    onSelect={() => setNeed(option.id)}
                    title={option.title}
                    note={option.note}
                    icon={option.icon}
                  />
                ))}
              </div>
            </div>

            <div className={need ? "" : "opacity-50"}>
              <StepHeading number="02">How many dogs?</StepHeading>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {dogCounts.map((option) => (
                  <Option
                    key={option.id}
                    selected={need !== null && dogs === option.id}
                    onSelect={() => setDogs(option.id)}
                    title={option.title}
                    note={option.note}
                  />
                ))}
              </div>
            </div>
          </div>

          <div
            aria-live="polite"
            className="rounded-[2rem] border-2 border-ink bg-cream p-6 text-ink lg:p-8"
          >
            <h3 className="flex items-center gap-4">
              <span className="label grid size-11 shrink-0 place-items-center rounded-full bg-aqua pt-0.5 text-sm">
                03
              </span>
              <span className="display text-[1.9rem] lg:text-[2.25rem]">Our suggestion</span>
            </h3>

            <div className="relative mt-6 aspect-[1.9] overflow-hidden rounded-[1.25rem]">
              <Image
                key={suggestion?.photo.src ?? "idle"}
                src={(suggestion?.photo ?? photos.poodle).src}
                alt={(suggestion?.photo ?? photos.poodle).alt}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
                style={{ objectPosition: suggestion?.position ?? "50% 30%" }}
              />
            </div>

            {suggestion ? (
              <div className="mt-6">
                <p className="display text-[1.7rem]">{suggestion.title}</p>
                <p className="mt-2 text-lg font-semibold text-teal">{suggestion.price}</p>
                <p className="mt-3 leading-snug">{suggestion.text}</p>
                <ArrowButton href={suggestion.href} className="mt-6">
                  {suggestion.cta}
                </ArrowButton>
              </div>
            ) : (
              <p className="mt-6 text-[1.3rem] leading-snug">
                Pick an option and we will suggest a stay. Your dog is welcome to keep playing.
              </p>
            )}

            <p className="mt-6 text-[0.9rem] text-ink/70">
              Prices from our current rate card. Veterans and first responders receive{" "}
              {prices.discountPercent}% off.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
