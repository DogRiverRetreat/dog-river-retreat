import Link from "next/link";
import type { ReactNode } from "react";

/* ---------------------------------------------------------------- icons */

const iconPaths = {
  arrow: (
    <>
      <path d="M7 17 17 7" />
      <path d="M8.5 7H17v8.5" />
    </>
  ),
  ball: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M5.2 6.2c3.2 2.6 3.2 9 0 11.6" />
      <path d="M18.8 6.2c-3.2 2.6-3.2 9 0 11.6" />
    </>
  ),
  moon: <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />,
  van: (
    <>
      <path d="M2.5 16V7.5a1 1 0 0 1 1-1h9.5V16" />
      <path d="M13 9.5h4.2l3.3 3.6V16H13" />
      <circle cx="7" cy="17" r="2" />
      <circle cx="17" cy="17" r="2" />
    </>
  ),
  tree: (
    <>
      <path d="m12 3 5 7h-2.5l4 6H5.500l4-6H7l5-7Z" />
      <path d="M12 16v5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5.2l3.3 2" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s7-6 7-11.5A7 7 0 0 0 5 9.5C5 15 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  camera: (
    <>
      <path d="M4 8h3l1.6-2.5h6.800L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" />
      <circle cx="12" cy="13.200" r="3.500" />
    </>
  ),
  medal: (
    <>
      <circle cx="12" cy="14.500" r="5.500" />
      <path d="m8.500 10-3-6.500h4.500L12 7l2-3.500h4.500l-3 6.500" />
    </>
  ),
  fence: (
    <>
      <path d="M5 21V7l2.500-3L10 7v14" />
      <path d="M14 21V7l2.500-3L19 7v14" />
      <path d="M3 11h18M3 17h18" />
    </>
  ),
  dogs: (
    <>
      <path d="M5.500 9.500 4 5l4.500 1.800a7 7 0 0 1 7 0L20 5l-1.500 4.500a7 7 0 1 1-13 0Z" />
      <path d="M9.500 12.500v.5M14.500 12.500v.5" />
      <path d="M10.500 16c.9.800 2.100.800 3 0" />
    </>
  ),
  clipboard: (
    <>
      <rect x="5" y="4.500" width="14" height="16.500" rx="2" />
      <path d="M9 4.500V3h6v1.500M9 10h6M9 14h6M9 18h3" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.500" y="5" width="17" height="15.500" rx="2" />
      <path d="M3.500 10h17M8 3v4M16 3v4" />
    </>
  ),
  phone: (
    <path d="M6.500 3.500h3l1.500 4.300-2 1.400a11.500 11.500 0 0 0 5.800 5.800l1.400-2 4.300 1.500v3a2 2 0 0 1-2.200 2A16.500 16.500 0 0 1 4.500 5.700a2 2 0 0 1 2-2.200Z" />
  ),
  mail: (
    <>
      <rect x="3" y="5.500" width="18" height="13.500" rx="2" />
      <path d="m3.500 7 8.500 6.500L20.500 7" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  check: <path d="m5 12.500 4.500 4.500L19 7.500" />,
  download: (
    <>
      <path d="M12 4v11M7.500 11l4.500 4.500 4.500-4.500" />
      <path d="M5 19.500h14" />
    </>
  ),
} as const;

export type IconName = keyof typeof iconPaths;

export function Icon({
  name,
  className = "size-5",
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {iconPaths[name]}
    </svg>
  );
}

/** Solid paw print, used for the brand mark and small accents. */
export function Paw({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <ellipse cx="5.300" cy="10.200" rx="2" ry="2.700" transform="rotate(-18 5.300 10.200)" />
      <ellipse cx="9.600" cy="6" rx="2.100" ry="2.900" transform="rotate(-6 9.600 6)" />
      <ellipse cx="14.400" cy="6" rx="2.100" ry="2.900" transform="rotate(6 14.400 6)" />
      <ellipse cx="18.700" cy="10.200" rx="2" ry="2.700" transform="rotate(18 18.700 10.200)" />
      <path d="M12 11.500c-3 0-5.600 3.100-5.600 5.700 0 1.900 1.500 2.800 3 2.800 1.100 0 1.700-.5 2.600-.5s1.500.5 2.600.5c1.500 0 3-.9 3-2.800 0-2.600-2.600-5.700-5.600-5.700Z" />
    </svg>
  );
}

export function Sparkle({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 1.500c.9 6.200 4.300 9.600 10.500 10.500-6.200.9-9.600 4.300-10.500 10.500C11.100 16.300 7.700 12.900 1.500 12 7.700 11.100 11.100 7.700 12 1.500Z" />
    </svg>
  );
}

/* ---------------------------------------------------------------- pills */

const pillTones = {
  dark: "bg-ink text-aqua",
  aqua: "bg-aqua text-ink",
  rust: "bg-rust text-ink",
  teal: "bg-teal text-cream",
  cream: "bg-cream text-ink",
} as const;

const pillDots = {
  dark: "bg-aqua",
  aqua: "bg-ink",
  rust: "bg-ink",
  teal: "bg-aqua",
  cream: "bg-rust",
} as const;

export function Pill({
  children,
  tone = "dark",
  className = "",
}: {
  children: ReactNode;
  tone?: keyof typeof pillTones;
  className?: string;
}) {
  return (
    <span
      className={`label inline-flex items-center gap-2.5 rounded-full px-4 pb-[0.5rem] pt-[0.62rem] text-[0.78rem] ${pillTones[tone]} ${className}`}
    >
      <span className={`-mt-0.5 size-2 rounded-full ${pillDots[tone]}`} />
      {children}
    </span>
  );
}

/* -------------------------------------------------------------- buttons */

const buttonTones = {
  teal: {
    body: "bg-teal text-paper hover:bg-ink",
    dot: "bg-aqua text-ink",
  },
  dark: {
    body: "bg-ink text-cream hover:bg-teal",
    dot: "bg-aqua text-ink",
  },
  outline: {
    body: "border-2 border-ink bg-transparent text-ink hover:bg-paper",
    dot: "bg-teal text-paper",
  },
  aqua: {
    body: "bg-aqua text-ink hover:bg-cream",
    dot: "bg-ink text-aqua",
  },
  cream: {
    body: "bg-cream text-ink hover:bg-paper",
    dot: "bg-teal text-paper",
  },
} as const;

export type ButtonTone = keyof typeof buttonTones;

/** The pill button with a round arrow badge used across the site. */
export function ArrowButton({
  href,
  children,
  tone = "teal",
  size = "md",
  className = "",
}: {
  href: string;
  children: ReactNode;
  tone?: ButtonTone;
  size?: "sm" | "md";
  className?: string;
}) {
  const t = buttonTones[tone];
  const sizing =
    size === "sm"
      ? "h-12 gap-3 pl-5 pr-1.5 text-[0.95rem]"
      : "h-14 gap-4 pl-7 pr-2 text-base";
  const dot = size === "sm" ? "size-9" : "size-10";
  const external = /^(https?:|tel:|sms:|mailto:)/.test(href);
  const classes = `group inline-flex shrink-0 items-center justify-between rounded-full font-semibold transition-colors duration-200 ${sizing} ${t.body} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      <span
        className={`grid ${dot} place-items-center rounded-full transition-transform duration-200 group-hover:rotate-45 ${t.dot}`}
      >
        <Icon name="arrow" className="size-4" />
      </span>
    </>
  );

  if (external) {
    const newTab = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}

/** Text link with a small round arrow, for "All services" style links. */
export function ArrowLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 font-semibold ${className}`}
    >
      <span className="underline-offset-4 group-hover:underline">{children}</span>
      <span className="grid size-8 place-items-center rounded-full bg-teal text-paper transition-transform duration-200 group-hover:rotate-45">
        <Icon name="arrow" className="size-3.5" />
      </span>
    </Link>
  );
}

/** Round icon badge used in card corners. */
export function IconBadge({
  name,
  className = "bg-ink text-aqua",
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <span className={`grid size-12 shrink-0 place-items-center rounded-full ${className}`}>
      <Icon name={name} className="size-5" />
    </span>
  );
}
