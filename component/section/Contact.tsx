import {
  ArrowRightIcon,
  EnvelopeSimpleIcon,
  FacebookLogoIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
  MapPinIcon,
  ShareNetworkIcon,
  YoutubeLogoIcon,
} from "@phosphor-icons/react";
import { BlurText } from "../ui/BlurText";
import ContactCardReveal from "./ContactCardReveal";

const socialLinks = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/ecellgcoea/",
    icon: InstagramLogoIcon,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@e-cellgcoea",
    icon: YoutubeLogoIcon,
  },
  {
    name: "LinkedIn",
    href: "https://in.linkedin.com/company/e-cell-gcoea",
    icon: LinkedinLogoIcon,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/ecellgcoea/",
    icon: FacebookLogoIcon,
  },
];

const cardClassName =
  "contact-card min-h-[350px] bg-[#101010] p-8 sm:p-9";
const iconTileClassName =
  "flex size-11 shrink-0 items-center justify-center rounded-md border border-[#5a1c24] bg-[#2a1012] text-[#d66b61]";
const actionClassName =
  "mt-6 flex w-fit items-center gap-2 text-lg font-medium text-[#d66b61] transition-colors hover:text-[#f08a7f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d66b61]";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-[#0d0d0d] px-5 py-16 text-neutral-100 sm:px-8 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 z-0 h-[28rem] w-[56rem] max-w-full -translate-x-1/2 rounded-full bg-red-800/20 blur-[120px]"
      />
      <div className="relative z-10 mx-auto max-w-6xl">
        <header className="mx-auto max-w-4xl text-center">
          <BlurText
            text="Reach us"
            as="h2"
            className="justify-center text-4xl font-semibold tracking-tight text-red-500 sm:text-5xl"
          />
          <p className="mt-5 text-lg leading-relaxed text-neutral-400 sm:text-xl">
            From questions to collaborations, we&apos;d love to hear from you.
            Reach out to the E-Cell GCOEA team and stay connected with
            E-Sammelan&apos;26.
          </p>
        </header>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          <ContactCardReveal className={cardClassName} delay={0}>
            <div className="flex items-center gap-3">
              <span className={iconTileClassName}>
                <EnvelopeSimpleIcon size={28} weight="fill" aria-hidden="true" />
              </span>
              <BlurText
                text="Email"
                as="h3"
                className="text-2xl font-semibold text-white"
              />
            </div>
            <p className="mt-6 text-lg leading-relaxed text-neutral-400">
              Have a question or want to work together? Drop us an email and
              we&apos;ll get back to you.
            </p>
            <a
              href="mailto:ecell@gcoea.ac.in"
              className="mt-4 inline-block text-lg text-white transition-colors hover:text-[#f08a7f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d66b61]"
            >
              ecell@gcoea.ac.in
            </a>
            <a href="mailto:ecell@gcoea.ac.in" className={actionClassName}>
              Send a mail
              <ArrowRightIcon size={20} aria-hidden="true" />
            </a>
          </ContactCardReveal>

          <ContactCardReveal className={cardClassName} delay={0.12}>
            <div className="flex items-center gap-3">
              <span className={iconTileClassName}>
                <ShareNetworkIcon size={27} weight="fill" aria-hidden="true" />
              </span>
              <BlurText
                text="Social"
                as="h3"
                className="text-2xl font-semibold text-white"
              />
            </div>
            <p className="mt-6 text-lg leading-relaxed text-neutral-400">
              Stay connected and see what we&apos;re working on. Follow us
              across our social channels.
            </p>
            <ul className="mt-7 flex flex-wrap items-center gap-4">
              {socialLinks.map(({ name, href, icon: Icon }) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={name}
                    title={name}
                    className="text-neutral-400 transition-colors hover:text-[#f08a7f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d66b61]"
                  >
                    <Icon size={32} weight="fill" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </ContactCardReveal>

          <ContactCardReveal className={cardClassName} delay={0.24}>
            <div className="flex items-center gap-3">
              <span className={iconTileClassName}>
                <MapPinIcon size={27} weight="fill" aria-hidden="true" />
              </span>
              <BlurText
                text="Location"
                as="h3"
                className="text-2xl font-semibold text-white"
              />
            </div>
            <p className="mt-6 text-lg leading-relaxed text-neutral-400">
              Come visit us or find us on the map. We&apos;d love to have you
              stop by.
            </p>
            <address className="mt-4 text-base leading-relaxed text-neutral-300 not-italic">
              Government College of Engineering
              <br />
              VMV Road, Kathora, Amravati 444604
              <br />
              Maharashtra, India
            </address>
            <a
              href="https://maps.google.com/?q=Government+College+of+Engineering,+Amravati"
              target="_blank"
              rel="noreferrer"
              className={actionClassName}
            >
              Open maps
              <ArrowRightIcon size={20} aria-hidden="true" />
            </a>
          </ContactCardReveal>
        </div>
      </div>
    </section>
  );
}
