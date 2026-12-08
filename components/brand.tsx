import Link from "next/link";
import { Paw } from "@/components/ui";

/**
 * Header lockup: a round paw mark with the name set in the display face.
 * This stands in for the existing logo, which the new design does not use.
 */
export function Brand({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onNavigate}
      aria-label="Dog River Retreat, home"
      className="group flex items-center gap-3"
    >
      <span className="grid size-11 place-items-center rounded-full bg-teal text-aqua transition-transform duration-200 group-hover:-rotate-12">
        <Paw className="size-6" />
      </span>
      <span className="font-display text-[1.35rem] font-extrabold uppercase leading-none tracking-[-0.01em] text-ink">
        <span className="relative top-[0.08em]">Dog River</span>
        <span className="relative top-[0.08em] hidden text-rust sm:inline"> Retreat</span>
      </span>
    </Link>
  );
}

/**
 * The oversized "DOG RIVER" wordmark from the hero and footer.
 * It is drawn as SVG text so it always spans the full width of its container.
 */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1000 142"
      role="img"
      aria-label="Dog River"
      className={`block h-auto w-full overflow-visible ${className}`}
    >
      <text
        x="0"
        y="139"
        textLength="1000"
        lengthAdjust="spacingAndGlyphs"
        fill="currentColor"
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 900,
          fontSize: "196px",
        }}
      >
        DOG RIVER
      </text>
    </svg>
  );
}
