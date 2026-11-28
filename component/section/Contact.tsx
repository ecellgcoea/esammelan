import {
  ArrowUpRightIcon,
  EnvelopeSimpleIcon,
  FacebookLogoIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
  MapPinIcon,
  YoutubeLogoIcon,
} from "@phosphor-icons/react";

const socialLinks = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/ecellgcoea/",
    icon: InstagramLogoIcon,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/ecellgcoea/",
    icon: FacebookLogoIcon,
  },
  {
    name: "LinkedIn",
    href: "https://in.linkedin.com/company/e-cell-gcoea",
    icon: LinkedinLogoIcon,
  },
  {
    name: "Email",
    href: "mailto:ecell@gcoea.ac.in",
    icon: EnvelopeSimpleIcon,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@e-cellgcoea",
    icon: YoutubeLogoIcon,
  },
];

export default function Contact() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-neutral-800 bg-[#040404] text-neutral-100"
    >
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid divide-y divide-neutral-800 md:grid-cols-[1.15fr_0.9fr_1fr] md:divide-x md:divide-y-0">
          <div className="py-9 md:pr-8 md:py-12">
            <p className="font-fs text-4xl tracking-wide text-white sm:text-5xl">
              E-SAMMELAN
            </p>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-neutral-400">
              Ideas grow when people come together. Join us in building a
              community that learns, creates, and moves entrepreneurship
              forward.
            </p>
          </div>

          <div className="py-9 md:px-8 md:py-12">
            <h2 className="text-base font-semibold uppercase tracking-[0.18em] text-neutral-300">
              Stay connected
            </h2>
            <ul className="mt-4 space-y-3">
              {socialLinks.map(({ name, href, icon: Icon }) => (
                <li key={name}>
                  <a
                    href={href}
                    target={name === "Email" ? undefined : "_blank"}
                    rel={name === "Email" ? undefined : "noreferrer"}
                    className="inline-flex items-center gap-3 text-base text-neutral-400 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-400"
                  >
                    <Icon
                      size={19}
                      weight="regular"
                      className="text-neutral-500"
                      aria-hidden="true"
                    />
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="py-9 md:pl-8 md:py-12">
            <h2 className="text-base font-semibold uppercase tracking-[0.18em] text-neutral-300">
              The gathering
            </h2>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-neutral-400">
              A space for curious minds to meet, share ideas, and explore
              entrepreneurship together.
            </p>
            <p className="mt-5 text-base font-medium text-neutral-200">
              E-Cell, Government College of Engineering, Amravati
            </p>
          </div>
        </div>

        <div className="grid border-t border-neutral-800 sm:grid-cols-3 sm:divide-x sm:divide-neutral-800">
          <a
            href="mailto:ecell@gcoea.ac.in"
            className="flex min-h-24 items-center gap-3 border-b border-neutral-800 py-5 text-base transition-colors hover:text-white sm:border-b-0 sm:px-6 sm:first:pl-0"
          >
            <EnvelopeSimpleIcon
              size={20}
              weight="regular"
              className="shrink-0 text-neutral-500"
              aria-hidden="true"
            />
            <span>
              <span className="block text-sm text-neutral-500">Email</span>
              <span className="mt-1 block text-neutral-200">
                ecell@gcoea.ac.in
              </span>
            </span>
          </a>
          <a
            href="https://ecell.gcoea.ac.in/"
            target="_blank"
            rel="noreferrer"
            className="flex min-h-24 items-center gap-3 border-b border-neutral-800 py-5 text-base transition-colors hover:text-white sm:border-b-0 sm:px-6"
          >
            <ArrowUpRightIcon
              size={20}
              weight="regular"
              className="shrink-0 text-neutral-500"
              aria-hidden="true"
            />
            <span>
              <span className="block text-sm text-neutral-500">Website</span>
              <span className="mt-1 block text-neutral-200">
                E-Cell GCOEA
              </span>
            </span>
          </a>
          <div className="flex min-h-24 items-center gap-3 py-5 text-base sm:px-6">
            <MapPinIcon
              size={20}
              weight="regular"
              className="shrink-0 text-neutral-500"
              aria-hidden="true"
            />
            <span>
              <span className="block text-sm text-neutral-500">Visit</span>
              <address className="mt-1 not-italic leading-relaxed text-neutral-200">
                Government College of Engineering
                <br />
                VMV Road, Kathora, Amravati 444604
                <br />
                Maharashtra, India
              </address>
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-neutral-800 py-5 text-sm text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 E-Sammelan. All rights reserved.</p>
          <p>An initiative by E-Cell GCOEA</p>
        </div>
      </div>
    </footer>
  );
}
