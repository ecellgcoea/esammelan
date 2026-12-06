import {
  FacebookLogoIcon,
  HeartIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
  YoutubeLogoIcon,
} from "@phosphor-icons/react";

const eventLinks = [
  { label: "Gaming Arena", href: "#gaming-arena" },
  { label: "Ignite Case", href: "#ignite-case" },
  { label: "Startup Expo", href: "#startup-expo" },
  { label: "Trade Verse", href: "#trade-verse" },
  { label: "IPL Auction", href: "#ipl-auction" },
];

const siteLinks = [
  { label: "Speakers", href: "#speaker-title" },
  { label: "Gallery", href: "#glimpse" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/ecellgcoea/",
    icon: InstagramLogoIcon,
  },
  {
    name: "LinkedIn",
    href: "https://in.linkedin.com/company/e-cell-gcoea",
    icon: LinkedinLogoIcon,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@e-cellgcoea",
    icon: YoutubeLogoIcon,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/ecellgcoea/",
    icon: FacebookLogoIcon,
  },
];

const linkClassName =
  "text-sm text-neutral-400 transition-colors hover:text-red-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-400";

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-neutral-800 bg-[#080808] px-5 pt-14 text-neutral-300 sm:px-8 sm:pt-16">
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4 md:gap-10">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-lg border border-red-800/70 bg-red-950/60 font-bold text-red-400">
                E
              </span>
              <div>
                <p className="font-semibold text-white">E-Cell GCOEA</p>
                <p className="text-xs text-neutral-500">E-Sammelan&apos;26</p>
              </div>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-neutral-400">
              Bringing ideas, people, and possibilities together through
              entrepreneurship.
            </p>
            <a
              href="mailto:ecell@gcoea.ac.in"
              className={`${linkClassName} mt-4 inline-block`}
            >
              ecell@gcoea.ac.in
            </a>
          </div>

          <nav aria-label="Events">
            <h2 className="text-sm font-semibold text-white">Events</h2>
            <ul className="mt-4 space-y-3">
              {eventLinks.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} className={linkClassName}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Explore">
            <h2 className="text-sm font-semibold text-white">Explore</h2>
            <ul className="mt-4 space-y-3">
              {siteLinks.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} className={linkClassName}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold text-white">Visit us</h2>
            <address className="mt-4 text-sm leading-relaxed text-neutral-400 not-italic">
              Government College of Engineering
              <br />
              VMV Road, Kathora
              <br />
              Amravati 444604, Maharashtra
            </address>
            <a
              href="https://maps.google.com/?q=Government+College+of+Engineering,+Amravati"
              target="_blank"
              rel="noreferrer"
              className={`${linkClassName} mt-4 inline-block`}
            >
              Open in maps
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-neutral-800 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1 text-sm text-neutral-500">
            <p>© 2026 E-Sammelan. All rights reserved.</p>
            <p>An initiative by E-Cell GCOEA</p>
          </div>
          <p className="flex flex-wrap items-center gap-1 text-sm text-neutral-500">
            Crafted with
            <HeartIcon
              size={16}
              weight="fill"
              className="text-red-400"
              aria-hidden="true"
            />
            by
            <a
              href="https://www.linkedin.com/in/piyushbelwe/"
              target="_blank"
              rel="noreferrer"
              className="text-neutral-300 underline underline-offset-2 transition-colors hover:text-red-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
            >
              Piyush Belwe
            </a>
            <span>(Technical Head)</span>
          </p>
          <ul className="flex items-center gap-1">
            {socialLinks.map(({ name, href, icon: Icon }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={name}
                  title={name}
                  className="flex size-10 items-center justify-center text-neutral-400 transition-colors hover:text-red-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
                >
                  <Icon size={20} weight="regular" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none select-none bg-linear-to-b from-white/60 via-white/25 to-transparent bg-clip-text text-center text-[clamp(4rem,15vw,14rem)] font-black leading-[0.8] tracking-[-0.07em] text-transparent whitespace-nowrap"
      >
        ESAMMELAN&apos;26
      </div>
    </footer>
  );
}