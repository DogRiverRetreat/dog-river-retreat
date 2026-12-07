import { ArrowButton } from "@/components/ui";
import { requestHref, site } from "@/lib/site";

/** The closing call to action shared by every page. */
export function CtaBand({
  title = "Ready for a retreat?",
  text = "Send us your dog's details and dates and we will check availability. Every visit is by appointment.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="shell pb-20 pt-6 lg:pb-28">
      <div className="flex flex-col gap-10 rounded-[2.25rem] bg-teal px-7 py-12 text-paper md:px-12 lg:flex-row lg:items-center lg:justify-between lg:px-16 lg:py-16">
        <div>
          <h2 className="display text-[clamp(2.4rem,4.8vw,4.2rem)]">{title}</h2>
          <p className="mt-5 max-w-xl text-xl leading-snug text-paper/90">{text}</p>
        </div>
        <div className="flex shrink-0 flex-col items-start gap-4">
          <ArrowButton href={requestHref} tone="aqua">
            Request a Stay
          </ArrowButton>
          <ArrowButton href={site.phoneHref} tone="cream">
            Call {site.phone}
          </ArrowButton>
        </div>
      </div>
    </section>
  );
}
