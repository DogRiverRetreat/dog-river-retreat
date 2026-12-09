"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Brand } from "@/components/brand";
import { ArrowButton, Icon } from "@/components/ui";
import { nav, requestHref, site } from "@/lib/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // Lock page scroll behind the mobile menu, and close it on Escape.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-cream">
      <div className="flex h-[4.75rem] items-center justify-between gap-6 px-5 lg:px-8">
        <Brand onNavigate={close} />

        <nav aria-label="Main" className="hidden items-center gap-5 xl:flex 2xl:gap-7">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap font-medium underline-offset-[6px] hover:underline"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-5">
          <Link
            href="/contact-us"
            className="hidden whitespace-nowrap font-medium underline-offset-[6px] hover:underline 2xl:block"
          >
            Contact
          </Link>
          <div className="hidden whitespace-nowrap sm:block">
            <ArrowButton href={requestHref} size="sm">
              Request a Stay
            </ArrowButton>
          </div>
          <a
            href={site.phoneHref}
            aria-label={`Text ${site.phone}`}
            className="grid size-11 place-items-center rounded-full bg-teal text-paper sm:hidden"
          >
            <Icon name="phone" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-11 place-items-center rounded-full border-2 border-ink xl:hidden"
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full h-[calc(100dvh-4.75rem)] overflow-y-auto border-t-2 border-ink bg-cream xl:hidden"
        >
          <nav aria-label="Mobile" className="shell flex flex-col py-6">
            {[...nav, { label: "About", href: "/about-us" }, { label: "Contact", href: "/contact-us" }].map(
              (item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={close}
                  className="display border-b-2 border-ink/15 pb-3 pt-5 text-[2rem]"
                >
                  {item.label}
                </Link>
              ),
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              <span onClick={close}>
                <ArrowButton href={requestHref}>Request a Stay</ArrowButton>
              </span>
              <ArrowButton href={site.phoneHref} tone="outline">
                Text {site.phone}
              </ArrowButton>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
