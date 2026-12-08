import { CtaBand } from "@/components/cta-band";
import { FeatureCards, PageHero, Section, Split, pageMeta } from "@/components/page-blocks";
import { ArrowButton, Icon } from "@/components/ui";
import { photos } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "About Dog River Retreat",
  description:
    "Dog River Retreat is a veteran-owned countryside dog boarding retreat on 18 acres in Douglasville, GA, owned and operated by USMC veteran Cruise Gatzman since 2019.",
  path: "/about-us",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        pill="About us"
        pillTone="teal"
        title="More than boarding. A retreat for your dog."
        lead="Dog River Retreat is a veteran-owned countryside dog boarding retreat on 18 beautiful acres in Douglasville, Georgia."
        photo={photos.pack}
        position="50% 40%"
        sticker={{ big: "We let dogs be dogs." }}
      >
        <ArrowButton href="/contact-us#request">Request a Stay</ArrowButton>
        <ArrowButton href="/photo-gallery" tone="outline">
          See the gallery
        </ArrowButton>
      </PageHero>

      <Section>
        <Split pill="Our story" pillTone="aqua" title="Wide-open space and plenty of friends.">
          <p>
            Here, dogs enjoy wide-open spaces, supervised outdoor adventures, and plenty of time
            to run, play and socialize with compatible companions. We only accept highly
            socialized dogs that thrive in this environment.
          </p>
          <p>
            Whether you are heading out of town for the weekend or planning an extended vacation,
            we provide a comfortable, engaging home away from home for your dog.
          </p>
          <p>
            We proudly serve Douglasville, Villa Rica, Carrollton and the surrounding West Georgia
            communities, with boarding transportation available for select Atlanta neighborhoods,
            including Buckhead, Brookhaven, Vinings and Sandy Springs.
          </p>
        </Split>
      </Section>

      <Section tone="ink">
        <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1fr] lg:gap-20">
          <div className="rounded-[2rem] bg-aqua p-8 text-ink lg:p-10">
            <Icon name="medal" className="size-12" />
            <p className="display mt-8 text-[2.6rem]">{site.owner}</p>
            <p className="mt-3 text-[1.15rem] font-semibold">Owner and operator</p>
            <p className="text-[1.15rem]">USMC veteran</p>
          </div>
          <div>
            <h2 className="display text-[clamp(2.2rem,4.2vw,3.6rem)]">
              Veteran-owned and operated since {site.founded}.
            </h2>
            <p className="mt-6 max-w-xl text-xl leading-snug text-cream/85">
              The retreat is run by its owner, with an emphasis on safety, compatibility and
              dependable service. To book or ask a question, contact {site.owner.split(" ")[0]}{" "}
              directly.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ArrowButton href={site.phoneHref} tone="aqua">
                Call {site.phone}
              </ArrowButton>
              <ArrowButton href={`mailto:${site.email}`} tone="cream">
                Email us
              </ArrowButton>
            </div>
          </div>
        </div>
      </Section>

      <Section pill="Why Dog River Retreat" pillTone="rust" title="A different approach to dog boarding.">
        <FeatureCards
          items={[
            {
              icon: "fence",
              title: "18-acre property",
              text: "Two large fenced play fields with room for outdoor activity and group play.",
            },
            {
              icon: "tree",
              title: "Private nature walks",
              text: "On-leash walks let your dog explore the whole 18 acres.",
            },
            {
              icon: "van",
              title: "Convenient transportation",
              text: "Scheduled boarding pickup and drop-off for select Atlanta neighborhoods.",
            },
          ]}
        />
      </Section>

      <CtaBand />
    </>
  );
}
