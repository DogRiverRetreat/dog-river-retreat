import { CtaBand } from "@/components/cta-band";
import { HomeFaq, Reviews, Steps } from "@/components/home/closing";
import { ServiceFinder } from "@/components/home/finder";
import { Hero, Intro, Marquee } from "@/components/home/hero";
import { Rates, Services } from "@/components/home/services";
import { Approach, GalleryTeaser, Retreat } from "@/components/home/story";
import { faqSchema, jsonLd } from "@/lib/schema";
import { homeFaqs } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Intro />
      <Services />
      <ServiceFinder />
      <Rates />
      <Approach />
      <Retreat />
      <GalleryTeaser />
      <Steps />
      <Reviews />
      <HomeFaq />
      <CtaBand />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema(homeFaqs)) }}
      />
    </>
  );
}
