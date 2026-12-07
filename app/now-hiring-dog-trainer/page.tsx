import { CheckList, FeatureCards, PageHero, Section, Split, pageMeta } from "@/components/page-blocks";
import { ArrowButton } from "@/components/ui";
import { photos } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Now Hiring: Dog Trainer",
  description:
    "Dog River Retreat in Douglasville, GA is hiring a canine trainer to build and lead a dog training program on our 18-acre property.",
  path: "/now-hiring-dog-trainer",
});

const applyHref = `mailto:${site.email}?subject=${encodeURIComponent("Canine trainer application")}`;

export default function HiringPage() {
  return (
    <>
      <PageHero
        pill="Trainer wanted"
        pillTone="rust"
        title="Join our pack as a canine trainer."
        lead="Dog River Retreat is expanding into professional dog training. We have 18 acres of versatile training ground, and we are looking for the trainer to build the program."
        photo={photos.pointer}
        position="50% 30%"
        sticker={{ big: "Start date: immediate.", small: "Douglasville, GA" }}
      >
        <ArrowButton href={applyHref}>Apply by email</ArrowButton>
      </PageHero>

      <Section pill="The opportunity" pillTone="aqua" title="Build the program your way.">
        <FeatureCards
          columns={2}
          items={[
            {
              icon: "clipboard",
              title: "Launch your training program",
              text: "Design your own training regimen, tailored to your expertise and style.",
            },
            {
              icon: "medal",
              title: "Performance-based earnings",
              text: "Trainers receive a generous percentage of training revenue, with a higher percentage for clients they bring to the retreat themselves.",
            },
          ]}
        />
      </Section>

      <Section tone="teal" pill="What we offer" pillTone="aqua" title="The ground, the clients and the support.">
        <FeatureCards
          items={[
            {
              icon: "fence",
              title: "Facilities",
              text: "Use our expansive, well-equipped training areas to run your sessions.",
            },
            {
              icon: "dogs",
              title: "Client base",
              text: "Immediate access to our existing clients, who are eager for training services.",
            },
            {
              icon: "check",
              title: "Support",
              text: "We handle the logistics, boarding infrastructure and marketing. You focus on training.",
            },
          ]}
        />
      </Section>

      <Section>
        <Split pill="Requirements" title="Who we are looking for.">
          <CheckList
            items={[
              "Certified in dog training, or substantial, provable experience",
              "A passion for dogs and training",
              "A commitment to positive reinforcement techniques",
            ]}
          />
          <p className="mt-9">
            To apply, email your resume, certifications and a brief overview of your training
            philosophy to{" "}
            <a href={applyHref} className="font-semibold text-teal underline underline-offset-4">
              {site.email}
            </a>
            .
          </p>
          <div className="mt-7">
            <ArrowButton href={applyHref}>Apply by email</ArrowButton>
          </div>
        </Split>
      </Section>
    </>
  );
}
