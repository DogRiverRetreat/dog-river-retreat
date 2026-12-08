import { FaqList } from "@/components/faq";
import { ArrowButton, ArrowLink, IconBadge, Pill, type IconName } from "@/components/ui";
import { googleRating, homeReviews, reviewBadge } from "@/lib/reviews";
import { homeFaqs, requestHref } from "@/lib/site";

const steps: {
  title: string;
  text: string;
  icon: IconName;
  card: string;
  number: string;
  tilt: string;
}[] = [
  {
    title: "Send the paperwork",
    text: "Fill in the new dog questionnaire and the waiver, and send us updated vaccine records.",
    icon: "clipboard",
    card: "bg-paper",
    number: "text-teal",
    tilt: "md:-rotate-[1.5deg]",
  },
  {
    title: "Book your dates",
    text: "Tell us when you need us. Every visit is by appointment, and new dogs are evaluated before they join the group.",
    icon: "calendar",
    card: "bg-aqua",
    number: "text-teal",
    tilt: "md:rotate-1 md:translate-y-3",
  },
  {
    title: "Drop off and relax",
    text: "Bring your dog to the retreat, or let us collect from select Atlanta neighborhoods. Then enjoy your trip.",
    icon: "dogs",
    card: "bg-teal text-paper",
    number: "text-aqua",
    tilt: "md:-rotate-1",
  },
];

export function Steps() {
  return (
    <section className="shell py-16 text-center lg:py-24">
      <Pill tone="aqua">How it works</Pill>
      <h2 className="display mx-auto mt-7 max-w-4xl text-[clamp(2.4rem,4.6vw,4rem)]">
        Three steps to a very good stay.
      </h2>

      <ol className="mt-12 grid gap-6 text-left md:grid-cols-3 lg:mt-14 lg:gap-8">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className={`card p-7 lg:p-9 ${step.card} ${step.tilt}`}
          >
            <div className="flex items-start justify-between">
              <span className={`display text-[4.5rem] leading-[0.8] lg:text-[5.5rem] ${step.number}`}>
                0{index + 1}
              </span>
              <IconBadge name={step.icon} />
            </div>
            <h3 className="display mt-6 text-[1.9rem]">{step.title}</h3>
            <p className="mt-4 leading-snug opacity-90">{step.text}</p>
          </li>
        ))}
      </ol>

      <div className="mt-12 flex flex-wrap justify-center gap-3 lg:mt-16">
        <ArrowButton href={requestHref}>Request a Stay</ArrowButton>
        <ArrowButton href="/#finder" tone="outline">
          Try the finder
        </ArrowButton>
      </div>
    </section>
  );
}

/** Card styles for the three homepage reviews, in order. Reviews live in lib/reviews.ts. */
const reviewStyles = [
  { card: "bg-teal text-paper md:-rotate-2", quote: "text-aqua", chip: "border-paper/40" },
  {
    card: "bg-paper border-2 border-ink md:rotate-1 md:translate-y-2",
    quote: "text-rust",
    chip: "border-ink/30",
  },
  { card: "bg-aqua md:-rotate-1", quote: "text-teal", chip: "border-ink/30" },
];

export function Reviews() {
  return (
    <section className="shell py-16 lg:py-24">
      <Pill tone="rust">Kind words</Pill>
      <div className="mt-7 flex flex-wrap items-end justify-between gap-6">
        <h2 className="display max-w-2xl text-[clamp(2.4rem,4.6vw,4rem)]">
          Happy dogs. Happy humans.
        </h2>
        <div className="max-w-xs">
          <p className="text-[0.95rem] font-medium text-ink/70">
            Rated {googleRating.stars} out of 5 from {googleRating.count} reviews on Google.
          </p>
          <ArrowLink href={googleRating.url} className="mt-3">
            Read them all on Google
          </ArrowLink>
        </div>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3 lg:gap-8">
        {homeReviews.map((review, index) => {
          const style = reviewStyles[index % reviewStyles.length];
          return (
            <figure key={review.who} className={`rounded-[1.75rem] p-8 lg:p-10 ${style.card}`}>
              <span
                aria-hidden="true"
                className={`display block h-12 text-[6.5rem] leading-[0.9] ${style.quote}`}
              >
                “
              </span>
              <span
                className={`mt-7 inline-block rounded-full border px-3.5 py-1 text-[0.85rem] font-medium ${style.chip}`}
              >
                {reviewBadge(review)}
              </span>
              <blockquote className="display mt-6 text-[1.35rem] leading-[1.1]">
                {review.text}
              </blockquote>
              <figcaption className="mt-8">
                <span className="block font-semibold">{review.who}</span>
                <span className="block opacity-80">{review.detail}</span>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}

export function HomeFaq() {
  return (
    <section className="shell py-16 lg:py-24">
      <div className="grid gap-10 lg:grid-cols-[0.75fr_1fr] lg:gap-20">
        <div>
          <Pill>FAQs</Pill>
          <h2 className="display mt-7 text-[clamp(2.4rem,4.6vw,4rem)]">Questions, answered.</h2>
          <p className="mt-6 max-w-sm text-ink/80">
            What new families usually ask before a first stay. Still wondering? We are happy to
            talk it through.
          </p>
          <ArrowLink href="/contact-us" className="mt-7">
            Ask us anything
          </ArrowLink>
        </div>
        <FaqList faqs={homeFaqs} />
      </div>
    </section>
  );
}
