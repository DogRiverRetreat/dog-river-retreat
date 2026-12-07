import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Frame } from "@/components/photo";
import { Icon, IconBadge, Pill, type IconName } from "@/components/ui";
import type { Photo } from "@/lib/images";

/** Per-page metadata with a canonical URL on the live domain. */
export function pageMeta({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path },
  };
}

type PillTone = "dark" | "aqua" | "rust" | "teal" | "cream";

export function PageHero({
  pill,
  pillTone = "dark",
  title,
  lead,
  photo,
  position = "center",
  sticker,
  children,
}: {
  pill: string;
  pillTone?: PillTone;
  title: string;
  lead: string;
  photo: Photo;
  position?: string;
  sticker?: { big: string; small?: string };
  children?: ReactNode;
}) {
  return (
    <section className="shell pb-12 pt-10 lg:pb-20 lg:pt-16">
      <div className="grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
        <div>
          <Pill tone={pillTone}>{pill}</Pill>
          <h1 className="display mt-7 text-[clamp(2.9rem,6vw,5.2rem)]">{title}</h1>
          <p className="mt-7 max-w-xl text-[1.3rem] leading-snug">{lead}</p>
          {children ? <div className="mt-9 flex flex-wrap gap-3">{children}</div> : null}
        </div>
        <div className="relative">
          <Frame
            photo={photo}
            position={position}
            preload
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="card aspect-[1.02] rounded-[2rem]"
          />
          {sticker ? (
            <div className="absolute -left-2 bottom-8 -rotate-3 rounded-[1.4rem] border-2 border-ink bg-aqua px-6 pb-4 pt-5 lg:-left-8">
              <p className="display text-[1.8rem] lg:text-[2.2rem]">{sticker.big}</p>
              {sticker.small ? <p className="mt-1 font-medium">{sticker.small}</p> : null}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

const sectionTones = {
  cream: "",
  sand: "bg-sand",
  teal: "bg-teal text-paper",
  ink: "bg-ink text-cream",
} as const;

export function Section({
  pill,
  pillTone = "dark",
  title,
  intro,
  tone = "cream",
  action,
  children,
}: {
  pill?: string;
  pillTone?: PillTone;
  title?: string;
  intro?: string;
  tone?: keyof typeof sectionTones;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className={`py-14 lg:py-20 ${sectionTones[tone]}`}>
      <div className="shell">
        {pill ? <Pill tone={pillTone}>{pill}</Pill> : null}
        {title ? (
          <div className="mt-7 flex flex-wrap items-end justify-between gap-6">
            <h2 className="display max-w-3xl text-[clamp(2.2rem,4.2vw,3.6rem)]">{title}</h2>
            {action}
          </div>
        ) : null}
        {intro ? <p className="mt-6 max-w-2xl text-xl leading-snug opacity-90">{intro}</p> : null}
        <div className={title || pill ? "mt-10 lg:mt-12" : ""}>{children}</div>
      </div>
    </section>
  );
}

export function FeatureCards({
  items,
  columns = 3,
}: {
  items: { icon: IconName; title: string; text: string }[];
  columns?: 2 | 3 | 4;
}) {
  const grid =
    columns === 4
      ? "sm:grid-cols-2 xl:grid-cols-4"
      : columns === 2
        ? "md:grid-cols-2"
        : "md:grid-cols-3";
  return (
    <ul className={`grid gap-5 ${grid}`}>
      {items.map((item) => (
        <li key={item.title} className="card bg-paper p-7 text-ink">
          <IconBadge name={item.icon} />
          <h3 className="display mt-6 text-[1.6rem]">{item.title}</h3>
          <p className="mt-3 leading-snug text-ink/80">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-4 text-[1.15rem] leading-snug">
          <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-aqua text-ink">
            <Icon name="check" className="size-4" />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

export function PriceRows({
  rows,
}: {
  rows: { label: string; price: string; note?: string }[];
}) {
  return (
    <dl className="border-b-2 border-ink">
      {rows.map((row) => (
        <div
          key={row.label}
          className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 border-t-2 border-ink py-5"
        >
          <dt className="display text-[1.5rem] lg:text-[1.75rem]">{row.label}</dt>
          <dd className="display text-[1.5rem] text-teal lg:text-[1.75rem]">{row.price}</dd>
          {row.note ? <dd className="w-full text-ink/75">{row.note}</dd> : null}
        </div>
      ))}
    </dl>
  );
}

export function NumberedSteps({
  items,
  light = false,
}: {
  items: { title: string; text: string }[];
  light?: boolean;
}) {
  return (
    <ol className={`border-b ${light ? "border-cream/25" : "border-ink/25"}`}>
      {items.map((item, index) => (
        <li
          key={item.title}
          className={`grid grid-cols-[3.5rem_1fr] gap-4 border-t py-7 lg:grid-cols-[5rem_1fr] ${
            light ? "border-cream/25" : "border-ink/25"
          }`}
        >
          <span className={`display text-[1.6rem] ${light ? "text-aqua" : "text-rust"}`}>
            0{index + 1}
          </span>
          <div>
            <h3 className="display text-[1.6rem]">{item.title}</h3>
            <p className="mt-3 max-w-2xl opacity-85">{item.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Chips({ items, tone = "paper" }: { items: readonly string[]; tone?: "paper" | "aqua" }) {
  return (
    <ul className="flex flex-wrap gap-3">
      {items.map((item) => (
        <li
          key={item}
          className={`display rounded-full border-2 border-ink px-5 pb-2.5 pt-3.5 text-[1.25rem] text-ink ${
            tone === "aqua" ? "bg-aqua" : "bg-paper"
          }`}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Two-column block: a heading on the left, free content on the right. */
export function Split({
  pill,
  pillTone = "dark",
  title,
  children,
}: {
  pill?: string;
  pillTone?: PillTone;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-8 lg:grid-cols-[0.8fr_1fr] lg:gap-20">
      <div>
        {pill ? <Pill tone={pillTone}>{pill}</Pill> : null}
        <h2 className={`display text-[clamp(2.2rem,4.2vw,3.6rem)] ${pill ? "mt-7" : ""}`}>{title}</h2>
      </div>
      <div className="prose-drt text-[1.15rem] leading-relaxed">{children}</div>
    </div>
  );
}
