import Link from "next/link";
import { Wordmark } from "@/components/brand";
import { ArrowButton } from "@/components/ui";
import { requestHref, site } from "@/lib/site";

const explore = [
  { label: "Dog Boarding", href: "/dog-boarding-douglasville" },
  { label: "Dog Daycare", href: "/dog-daycare-douglasville" },
  { label: "Atlanta Pickup", href: "/atlanta-transportation" },
  { label: "Pricing", href: "/pricing" },
  { label: "Photo Gallery", href: "/photo-gallery" },
];

const retreat = [
  { label: "About Us", href: "/about-us" },
  { label: "Where They Sleep", href: "/where-they-sleep" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "Contact", href: "/contact-us" },
  { label: "Now Hiring", href: "/now-hiring-dog-trainer" },
];

export function Address() {
  const { street, showStreet, city, region, postalCode } = site.address;
  return (
    <address className="not-italic">
      {showStreet && street ? (
        <>
          {street}
          <br />
        </>
      ) : null}
      {city}, {region} {postalCode}
    </address>
  );
}

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="label text-[0.8rem] text-aqua">{title}</h2>
      <div className="mt-5 space-y-3.5 text-[1.05rem] text-cream/90">{children}</div>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-ink text-cream">
      <div className="shell pb-10 pt-20 md:pt-28">
        <div className="grid gap-14 lg:grid-cols-[1.35fr_2fr]">
          <div>
            <p className="display text-[clamp(2.75rem,5vw,4rem)] text-cream">
              We let dogs
              <br />
              be dogs.
            </p>
            <p className="mt-6 max-w-sm text-lg text-cream/80">
              Outdoor-inspired dog boarding and daycare on 18 acres in Douglasville, Georgia.
            </p>
            <ArrowButton href={requestHref} tone="aqua" className="mt-8">
              Request a Stay
            </ArrowButton>
          </div>

          <div className="grid gap-10 sm:grid-cols-[1fr_1fr_1.4fr]">
            <FooterColumn title="Explore">
              {explore.map((item) => (
                <Link key={item.href} href={item.href} className="block hover:text-aqua">
                  {item.label}
                </Link>
              ))}
            </FooterColumn>
            <FooterColumn title="Retreat">
              {retreat.map((item) => (
                <Link key={item.href} href={item.href} className="block hover:text-aqua">
                  {item.label}
                </Link>
              ))}
            </FooterColumn>
            <FooterColumn title="Visit">
              <div>
                <span className="block font-semibold text-cream">{site.legalName}</span>
                <Address />
              </div>
              <a href={site.phoneHref} className="block hover:text-aqua">
                Text {site.phone}
              </a>
              <a href={`mailto:${site.email}`} className="block [overflow-wrap:anywhere] hover:text-aqua">
                {site.email}
              </a>
              <p className="text-[0.95rem] text-cream/70">Open {site.hours}</p>
            </FooterColumn>
          </div>
        </div>

        <Wordmark className="mt-16 text-aqua md:mt-24" />

        <div className="mt-12 flex flex-col gap-4 border-t border-cream/25 pt-8 text-[0.95rem] text-cream/75 md:flex-row md:items-center md:justify-between">
          <p>
            © 2026 {site.legalName}. Veteran-owned and operated since {site.founded}.
          </p>
          <div className="flex gap-7">
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-aqua"
            >
              Instagram
            </a>
            <a
              href={site.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-aqua"
            >
              Facebook
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
