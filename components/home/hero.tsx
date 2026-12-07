import Link from "next/link";
import { Wordmark } from "@/components/brand";
import { Frame } from "@/components/photo";
import { ArrowButton, Icon, Pill, Sparkle } from "@/components/ui";
import { photos } from "@/lib/images";
import { prices, requestHref, site } from "@/lib/site";

export function Hero() {
  return (
    <section className="shell pb-6 pt-8 lg:pt-12">
      <div aria-hidden="true">
        <Wordmark className="text-rust" />
        <div className="mt-3 flex items-center gap-4 lg:mt-5">
          <span className="label text-[0.7rem] tracking-[0.55em] sm:text-sm">Retreat</span>
          <span className="h-0.5 flex-1 bg-ink/15" />
          <span className="label text-[0.7rem] sm:text-sm">Est. {site.founded}</span>
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:mt-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1.1fr)_minmax(0,0.68fr)] lg:gap-9">
        {/* Copy */}
        <div className="flex flex-col">
          <Pill className="self-start">Boarding · Daycare · 18 acres</Pill>
          <h1 className="display mt-7 text-[clamp(3rem,5.4vw,4.6rem)]">
            Dog boarding with room to run.
          </h1>
          <p className="mt-6 max-w-md text-xl leading-snug">
            Adventure-style dog boarding and daycare on 18 countryside acres in Douglasville, GA.
            Veteran-owned since {site.founded}.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ArrowButton href="#services" tone="dark" size="sm">
              Explore Services
            </ArrowButton>
            <ArrowButton href={requestHref} size="sm">
              Request a Stay
            </ArrowButton>
          </div>
          <div className="mt-auto pt-9">
            <p className="flex items-start gap-3 border-t-2 border-ink pt-5 text-[0.95rem] font-medium">
              <Icon name="pin" className="mt-0.5 size-5 shrink-0 text-rust" />
              Open {site.hours}, in {site.address.city}, {site.address.region}
            </p>
          </div>
        </div>

        {/* Main photo */}
        <div className="relative">
          <Frame
            photo={photos.pack}
            preload
            sizes="(min-width: 1024px) 40vw, 100vw"
            position="50% 40%"
            className="card aspect-[0.95] rounded-[2rem] lg:aspect-auto lg:h-full lg:min-h-[32rem]"
          />
          <div className="absolute -left-3 bottom-8 grid size-32 -rotate-6 place-items-center rounded-full border-2 border-ink bg-aqua text-center lg:-left-9 lg:size-36">
            <div>
              <Icon name="medal" className="mx-auto size-8" />
              <p className="label mt-1.5 text-[0.82rem] leading-[1.15]">
                Veteran
                <br />
                owned
              </p>
            </div>
          </div>
        </div>

        {/* Side cards */}
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-1 lg:gap-7">
          <Link
            href="/dog-daycare-douglasville"
            className="card group flex min-h-[15rem] flex-col justify-between bg-aqua p-6 transition-transform duration-200 hover:-translate-y-1 lg:min-h-[17rem] lg:p-7"
          >
            <Icon name="ball" className="size-9" />
            <div>
              <h2 className="display text-[1.55rem] sm:text-[1.9rem] lg:text-[2.1rem]">
                Play days from ${prices.daycareDay}.
              </h2>
              <p className="mt-3 text-[0.98rem] leading-snug">
                Daycare in two big fenced fields. {prices.daycarePackDays} days for $
                {prices.daycarePack}.
              </p>
            </div>
          </Link>

          <Link
            href="/dog-boarding-douglasville"
            className="card group relative block min-h-[15rem] overflow-hidden transition-transform duration-200 hover:-translate-y-1"
          >
            <Frame
              photo={photos.stallWithLab}
              sizes="(min-width: 1024px) 22vw, 50vw"
              position="50% 62%"
              cover
            />
            <span className="label absolute bottom-5 left-4 flex -rotate-3 items-center gap-2 rounded-full bg-paper px-4 pb-2 pt-2.5 text-[0.8rem] shadow-sm">
              Sleepover?
              <Icon name="arrow" className="-mt-0.5 size-3.5" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

const marqueeWords = ["Run", "Play", "Nap", "Repeat"];

export function Marquee() {
  const words = [...marqueeWords, ...marqueeWords, ...marqueeWords];
  return (
    <div className="overflow-hidden py-10 lg:py-16" aria-hidden="true">
      <div className="-mx-6 -rotate-2 bg-ink py-4 text-aqua lg:py-5">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((half) => (
            <div key={half} className="flex shrink-0 items-center">
              {words.map((word, index) => (
                <span key={index} className="flex items-center">
                  <span className="font-display px-5 pt-[0.12em] text-[2rem] font-extrabold uppercase leading-none lg:text-[2.9rem]">
                    {word}
                  </span>
                  <Sparkle className="size-6 lg:size-8" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const introTiles = [
  { icon: "fence", label: "Two fenced play fields" },
  { icon: "dogs", label: "Supervised group play" },
  { icon: "medal", label: `Veteran-owned since ${site.founded}` },
] as const;

export function Intro() {
  return (
    <section className="shell py-14 lg:py-20">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <Pill tone="aqua">Hello from Dog River</Pill>
          <h2 className="display mt-7 text-[clamp(2.4rem,4.6vw,4rem)]">
            A countryside retreat for dogs who love to run.
          </h2>
        </div>
        <div className="lg:pt-16">
          <p className="text-[1.35rem] leading-snug">
            Dog River Retreat is a veteran-owned boarding and daycare retreat on 18 acres in
            Douglasville, Georgia. Dogs get wide-open space, supervised outdoor adventures and
            plenty of time to run, play and socialize with compatible companions.
          </p>
          <p className="mt-6 text-ink/75">
            Whether you are away for the weekend or planning a longer vacation, we give friendly,
            social dogs a comfortable, engaging home away from home.
          </p>
          <ul className="mt-9 grid gap-4 sm:grid-cols-3">
            {introTiles.map((tile) => (
              <li key={tile.label} className="card bg-cream p-5">
                <Icon name={tile.icon} className="size-7 text-teal" />
                <p className="mt-4 font-semibold leading-snug">{tile.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
