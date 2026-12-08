import Image from "next/image";
import { CtaBand } from "@/components/cta-band";
import { pageMeta } from "@/components/page-blocks";
import { ArrowButton, Pill } from "@/components/ui";
import { photos } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Photo Gallery",
  description:
    "Photos from Dog River Retreat in Douglasville, GA: dogs at play in the fenced fields, the 18-acre property and the indoor sleeping quarters.",
  path: "/photo-gallery",
});

const gallery = [
  photos.pack,
  photos.pointer,
  photos.bunnyEars,
  photos.sleepingQuarters,
  photos.labsSmiling,
  photos.doodleTrot,
  photos.poodle,
  photos.goldenWalking,
  photos.sunRoll,
  photos.stallWithLab,
  photos.doodlePair,
  photos.spottedDog,
  photos.doodleAndLab,
  photos.sniffingPair,
  photos.stallDoors,
  photos.doodleShade,
];

export default function GalleryPage() {
  return (
    <>
      <section className="shell pb-6 pt-10 lg:pt-16">
        <Pill>The gallery</Pill>
        <div className="mt-7 flex flex-wrap items-end justify-between gap-6">
          <h1 className="display text-[clamp(2.9rem,6vw,5.2rem)]">A peek at the retreat.</h1>
          <ArrowButton href={site.social.instagram} tone="dark">
            Follow on Instagram
          </ArrowButton>
        </div>
        <p className="mt-7 max-w-xl text-[1.3rem] leading-snug">
          Play fields, sleeping quarters and a lot of very happy faces.
        </p>
      </section>

      <section className="shell pb-16 pt-8 lg:pb-24">
        <div className="columns-2 gap-4 lg:columns-3 lg:gap-5">
          {gallery.map((photo, index) => (
            <Image
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(min-width: 1024px) 33vw, 50vw"
              preload={index < 3}
              className="card mb-4 h-auto w-full break-inside-avoid lg:mb-5"
            />
          ))}
        </div>
      </section>

      <CtaBand
        title="Picture your dog here."
        text="Send us your dates and a little about your dog, and we will check availability."
      />
    </>
  );
}
