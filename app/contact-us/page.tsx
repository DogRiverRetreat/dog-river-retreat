import { Suspense } from "react";
import { pageMeta } from "@/components/page-blocks";
import { RequestForm } from "@/components/request-form";
import { Address } from "@/components/site-footer";
import { Icon, IconBadge, Pill } from "@/components/ui";
import { clientForms, site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact Us: Dog Boarding in Douglasville, GA",
  description: `Request dog boarding or daycare at Dog River Retreat in Douglasville, GA. Text ${site.phone} or email ${site.email}. Every visit is by appointment.`,
  path: "/contact-us",
});

export default function ContactPage() {
  return (
    <>
      <section className="shell pb-12 pt-10 lg:pb-16 lg:pt-16">
        <Pill tone="aqua">Reach out to us</Pill>
        <h1 className="display mt-7 max-w-4xl text-[clamp(2.9rem,6vw,5.2rem)]">
          Let&apos;s plan your dog&apos;s stay.
        </h1>
        <p className="mt-7 max-w-xl text-[1.3rem] leading-snug">
          Text, email or send a request below. Every visit, drop-off and pickup is by appointment,
          so we will confirm a time with you.
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          <a
            href={site.phoneHref}
            className="card group bg-teal p-7 text-paper transition-transform duration-200 hover:-translate-y-1"
          >
            <IconBadge name="phone" />
            <p className="label mt-7 text-[0.78rem] text-aqua">Text</p>
            <p className="display mt-2 text-[2rem]">{site.phone}</p>
            <p className="mt-2 text-paper/85">
              Texts only, please. {site.owner} replies fast and will call you if it&apos;s easier to talk.
            </p>
          </a>
          <a
            href={`mailto:${site.email}`}
            className="card group bg-aqua p-7 transition-transform duration-200 hover:-translate-y-1"
          >
            <IconBadge name="mail" />
            <p className="label mt-7 text-[0.78rem]">Email</p>
            <p className="display mt-2 break-all text-[1.45rem] leading-tight">{site.email}</p>
            <p className="mt-2">Send vaccine records here too.</p>
          </a>
          <div className="card bg-paper p-7">
            <IconBadge name="pin" />
            <p className="label mt-7 text-[0.78rem] text-teal">Visit by appointment</p>
            <div className="display mt-2 text-[1.6rem] leading-tight">
              <Address />
            </div>
            <p className="mt-2 text-ink/80">Open {site.hours}.</p>
          </div>
        </div>
      </section>

      <section id="request" className="scroll-mt-24 bg-teal py-14 text-paper lg:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[0.75fr_1fr] lg:gap-16">
          <div>
            <Pill tone="aqua">Request a stay</Pill>
            <h2 className="display mt-7 text-[clamp(2.2rem,4.2vw,3.6rem)]">
              Tell us about your dog.
            </h2>
            <p className="mt-6 max-w-md text-xl leading-snug text-paper/90">
              Give us the basics and the dates you need. We will check availability and come back
              to you.
            </p>
            <ul className="mt-8 space-y-4 text-[1.05rem]">
              {[
                site.aggressionPolicy,
                "New dogs are evaluated before joining group play.",
                "Updated vaccine records are required.",
                "Atlanta pickups run on weekdays only.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-aqua text-ink">
                    <Icon name="check" className="size-3.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <Suspense
            fallback={<div className="card min-h-[36rem] bg-cream" aria-hidden="true" />}
          >
            <RequestForm />
          </Suspense>
        </div>
      </section>

      <section className="shell py-14 lg:py-20">
        <Pill tone="rust">Before the first stay</Pill>
        <h2 className="display mt-7 max-w-3xl text-[clamp(2.2rem,4.2vw,3.6rem)]">
          Three forms, plus vaccine records.
        </h2>
        <p className="mt-6 max-w-2xl text-xl leading-snug">
          Download the forms, fill them in and send them back with your dog&apos;s updated vaccine
          records.
        </p>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {clientForms.map((form) => (
            <li key={form.title}>
              <a
                href={form.href}
                target="_blank"
                rel="noopener noreferrer"
                className="card group flex h-full flex-col bg-paper p-7 transition-transform duration-200 hover:-translate-y-1"
              >
                <IconBadge name="download" />
                <h3 className="display mt-6 text-[1.6rem]">{form.title}</h3>
                <p className="mt-3 flex-1 text-ink/80">{form.note}</p>
                <p className="mt-5 font-semibold text-teal underline-offset-4 group-hover:underline">
                  Download PDF
                </p>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
