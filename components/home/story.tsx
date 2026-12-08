import { Frame } from "@/components/photo";
import { ArrowButton, Icon, Paw, Pill } from "@/components/ui";
import { photos, type Photo } from "@/lib/images";
import { prices, site } from "@/lib/site";

const approach = [
  {
    title: "Eighteen acres to explore.",
    text: "Our countryside property gives dogs plenty of outdoor space to exercise, play and socialize, with two large fenced fields for group play.",
  },
  {
    title: "Playmates who match.",
    text: "We welcome friendly, well-socialized dogs, and every new guest is evaluated first so play groups stay compatible.",
  },
  {
    title: "Outdoors by day, cozy by night.",
    text: "After a day outside, boarders eat, rest and sleep indoors in heated and cooled quarters with custom-built wooden stalls.",
  },
  {
    title: "Run by the owner.",
    text: `${site.owner}, a USMC veteran, has owned and operated the retreat since ${site.founded}, with an emphasis on safety, compatibility and dependable service.`,
  },
];

export function Approach() {
  return (
    <section className="bg-ink py-16 text-cream lg:py-28">
      <div className="shell grid gap-12 lg:grid-cols-[0.92fr_1fr] lg:gap-20">
        <div className="relative self-start lg:sticky lg:top-28">
          <Frame
            photo={photos.goldenWalking}
            position="50% 40%"
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="aspect-[0.92] rounded-[2rem]"
          />
          <div className="absolute -right-2 top-8 rotate-3 rounded-[1.4rem] bg-aqua px-6 pb-4 pt-5 text-ink lg:-right-8">
            <p className="display text-[1.9rem] lg:text-[2.4rem]">Dogs being dogs.</p>
            <p className="mt-1 font-medium">All day.</p>
          </div>
        </div>

        <div>
          <Pill tone="aqua">Our approach</Pill>
          <h2 className="display mt-7 text-[clamp(2.4rem,4.6vw,4rem)]">
            What makes us different? We let dogs be dogs.
          </h2>
          <ol className="mt-10">
            {approach.map((item, index) => (
              <li
                key={item.title}
                className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-cream/25 py-7 lg:grid-cols-[5rem_1fr]"
              >
                <span className="display text-[1.6rem] text-aqua">0{index + 1}</span>
                <div>
                  <h3 className="display text-[1.6rem]">{item.title}</h3>
                  <p className="mt-3 text-cream/80">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

const places: {
  chip: string;
  title: string;
  tags: string;
  note: string;
  photo: Photo;
  position: string;
}[] = [
  {
    chip: "Two fenced fields",
    title: "The play fields",
    tags: "Group play · Room to run · Supervised",
    note: "Compatible dogs play together outdoors, with someone watching.",
    photo: photos.doodleTrot,
    position: "50% 55%",
  },
  {
    chip: "Heated and cooled",
    title: "The sleeping quarters",
    tags: "Custom wooden stalls · Bigger stalls for siblings",
    note: "An exterior door opens straight onto a fenced play area.",
    photo: photos.stallDoors,
    position: "50% 50%",
  },
  {
    chip: "On-leash nature walks",
    title: "The 18 acres",
    tags: `Private walks · $${prices.walk} for ${prices.walkMinutes} minutes`,
    note: "Add a one-on-one walk around the property to any stay.",
    photo: photos.doodleShade,
    position: "50% 50%",
  },
];

export function Retreat() {
  return (
    <section className="shell py-16 lg:py-24">
      <Pill tone="teal">The retreat</Pill>
      <div className="mt-7 flex flex-wrap items-end justify-between gap-6">
        <h2 className="display max-w-3xl text-[clamp(2.4rem,4.6vw,4rem)]">
          Room to play. Somewhere cozy to crash.
        </h2>
        <ArrowButton href="/where-they-sleep" tone="outline">
          Where they sleep
        </ArrowButton>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-3 lg:mt-12">
        {places.map((place) => (
          <article key={place.title}>
            <div className="relative">
              <Frame
                photo={place.photo}
                position={place.position}
                className="card aspect-[0.95] rounded-[1.75rem]"
              />
              <span className="label absolute bottom-4 left-4 rounded-full bg-paper px-4 pb-2 pt-2.5 text-[0.74rem]">
                {place.chip}
              </span>
            </div>
            <h3 className="display mt-6 text-[2rem]">{place.title}</h3>
            <p className="mt-2 font-medium text-teal">{place.tags}</p>
            <p className="mt-4 flex items-start gap-3 rounded-[1.1rem] bg-aqua px-4 py-3.5 leading-snug">
              <Paw className="mt-0.5 size-5 shrink-0" />
              {place.note}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Tile({
  photo,
  label,
  position = "center",
  className = "",
}: {
  photo: Photo;
  label: string;
  position?: string;
  className?: string;
}) {
  return (
    <figure className={`card relative overflow-hidden ${className}`}>
      <Frame
        photo={photo}
        position={position}
        sizes="(min-width: 1024px) 50vw, 100vw"
        cover
      />
      <figcaption className="label absolute bottom-4 left-4 rounded-full bg-paper px-4 pb-2 pt-2.5 text-[0.74rem]">
        {label}
      </figcaption>
    </figure>
  );
}

export function GalleryTeaser() {
  return (
    <section className="bg-sand py-16 lg:py-24">
      <div className="shell">
        <Pill>The gallery</Pill>
        <div className="mt-7 flex flex-wrap items-end justify-between gap-6">
          <h2 className="display max-w-2xl text-[clamp(2.4rem,4.6vw,4rem)]">
            A peek at the retreat.
          </h2>
          <ArrowButton href="/photo-gallery" tone="dark">
            See the gallery
          </ArrowButton>
        </div>

        <div className="mt-10 grid auto-rows-[11rem] grid-cols-2 gap-4 sm:auto-rows-[13rem] lg:mt-12 lg:auto-rows-[15rem] lg:grid-cols-4 lg:gap-5">
          <Tile photo={photos.bunnyEars} label="Easter best" position="50% 40%" className="row-span-2" />
          <Tile photo={photos.pointer} label="Zoomies" position="50% 28%" className="lg:col-span-2" />
          <Tile
            photo={photos.poodle}
            label="Tongue out"
            position="60% 40%"
            className="lg:col-start-4 lg:row-span-2 lg:row-start-1"
          />
          <Tile photo={photos.doodleAndLab} label="Best buds" position="50% 30%" />
          <Tile photo={photos.sunRoll} label="Sun nap" position="50% 75%" />
          <Tile
            photo={photos.labsSmiling}
            label="Welcome committee"
            position="50% 62%"
            className="col-span-2"
          />
          <Tile photo={photos.sniffingPair} label="On the scent" position="50% 45%" />
          <a
            href={site.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="card group flex flex-col justify-between bg-aqua p-5 transition-transform duration-200 hover:-translate-y-1 lg:p-6"
          >
            <Icon name="camera" className="size-9" />
            <div>
              <p className="display text-[1.6rem] lg:text-[1.9rem]">Follow the pack.</p>
              <p className="mt-2 flex items-center gap-2 text-[0.95rem] font-medium">
                @dogriverretreat
                <Icon name="arrow" className="size-4 transition-transform group-hover:rotate-45" />
              </p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
