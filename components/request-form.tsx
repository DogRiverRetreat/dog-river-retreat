"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Icon } from "@/components/ui";
import { site } from "@/lib/site";

const services = [
  { id: "boarding", label: "Overnight boarding" },
  { id: "daycare", label: "Daycare" },
  { id: "atlanta", label: "Boarding with Atlanta pickup" },
] as const;

type ServiceId = (typeof services)[number]["id"];

const field =
  "mt-2 w-full rounded-2xl border-2 border-ink bg-paper px-4 py-3 text-ink placeholder:text-ink/40 focus:outline-none focus-visible:outline-[3px] focus-visible:outline-rust";

/**
 * Stay request form. There is no backend yet (PLAN.md open question 7), so
 * submitting opens the visitor's own email app with the request written out,
 * addressed to the retreat. Nothing is sent or stored by the site.
 */
export function RequestForm({ town }: { town?: string }) {
  const params = useSearchParams();
  const requested = params.get("service");
  // Town pages are for local drop-off, so they leave the Atlanta pickup option out.
  const options = town ? services.filter((item) => item.id !== "atlanta") : services;
  const initial: ServiceId = options.some((service) => service.id === requested)
    ? (requested as ServiceId)
    : "boarding";

  const [service, setService] = useState<ServiceId>(initial);
  const [opened, setOpened] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const label = services.find((item) => item.id === service)?.label ?? "Stay";

    const subject = `${label} request: ${value("dog") || "my dog"}${
      value("dates") ? ` (${value("dates")})` : ""
    }`;
    const lines = [
      `Service: ${label}`,
      `Dates: ${value("dates")}`,
      town ? `Dropping off from: ${town}` : null,
      "",
      `Dog's name: ${value("dog")}`,
      `Breed and age: ${value("breed")}`,
      `Number of dogs: ${value("count")}`,
      service === "atlanta" ? `Pickup neighborhood: ${value("neighborhood")}` : null,
      "",
      `My name: ${value("name")}`,
      `Phone: ${value("phone")}`,
      "",
      value("notes") ? `Notes: ${value("notes")}` : null,
      "",
      "(Please attach your dog's updated vaccine records to this email.)",
    ].filter((line) => line !== null);

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(lines.join("\n"))}`;
    setOpened(true);
  }

  return (
    <form onSubmit={onSubmit} className="card bg-cream p-6 text-ink md:p-9">
      <fieldset>
        <legend className="display text-[1.5rem]">What do you need?</legend>
        <div className="mt-4 flex flex-wrap gap-3">
          {options.map((item) => (
            <label
              key={item.id}
              className={`cursor-pointer rounded-full border-2 border-ink px-5 py-2.5 font-semibold transition-colors has-focus-visible:outline-[3px] has-focus-visible:outline-rust ${
                service === item.id ? "bg-ink text-aqua" : "bg-paper hover:bg-aqua"
              }`}
            >
              <input
                type="radio"
                name="service"
                value={item.id}
                checked={service === item.id}
                onChange={() => setService(item.id)}
                className="sr-only"
              />
              {item.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <label className="block font-semibold">
          Your name
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block font-semibold">
          Phone
          <input name="phone" type="tel" required autoComplete="tel" className={field} />
        </label>
        <label className="block font-semibold">
          Dog&apos;s name
          <input name="dog" required className={field} />
        </label>
        <label className="block font-semibold">
          Breed and age
          <input name="breed" placeholder="Golden doodle, 3 years" className={field} />
        </label>
        <label className="block font-semibold">
          Dates you need
          <input name="dates" required placeholder="Fri June 12 to Mon June 15" className={field} />
        </label>
        <label className="block font-semibold">
          How many dogs?
          <select name="count" defaultValue="1" className={field}>
            <option value="1">1</option>
            <option value="2">2 (siblings)</option>
            <option value="3 or more">3 or more</option>
          </select>
        </label>
        {service === "atlanta" ? (
          <label className="block font-semibold md:col-span-2">
            Pickup neighborhood
            <input name="neighborhood" required placeholder="Buckhead" className={field} />
          </label>
        ) : null}
        <label className="block font-semibold md:col-span-2">
          Anything we should know?
          <textarea
            name="notes"
            rows={4}
            placeholder="Temperament, medications, how your dog does with other dogs"
            className={field}
          />
        </label>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-5">
        <button
          type="submit"
          className="group inline-flex h-14 items-center gap-4 rounded-full bg-teal pl-7 pr-2 font-semibold text-paper transition-colors hover:bg-ink"
        >
          Write my request
          <span className="grid size-10 place-items-center rounded-full bg-aqua text-ink transition-transform duration-200 group-hover:rotate-45">
            <Icon name="arrow" className="size-4" />
          </span>
        </button>
        <p className="max-w-sm text-[0.95rem] text-ink/75" role="status">
          {opened
            ? `Your email app should now be open with the request ready to send. If nothing opened, email ${site.email} or call ${site.phone}.`
            : "This opens your email app with the request written out, ready to send to us."}
        </p>
      </div>
    </form>
  );
}
