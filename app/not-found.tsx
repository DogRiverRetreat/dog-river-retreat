import { ArrowButton, Pill } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="shell py-24 text-center lg:py-36">
      <Pill tone="rust">404</Pill>
      <h1 className="display mx-auto mt-7 max-w-3xl text-[clamp(2.9rem,6vw,5.2rem)]">
        This page has run off.
      </h1>
      <p className="mx-auto mt-7 max-w-md text-[1.3rem] leading-snug">
        We could not find that page. Head back home or get in touch and we will point you the
        right way.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <ArrowButton href="/">Back home</ArrowButton>
        <ArrowButton href="/contact-us" tone="outline">
          Contact us
        </ArrowButton>
      </div>
    </section>
  );
}
