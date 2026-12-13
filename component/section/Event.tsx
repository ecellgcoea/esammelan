import Image from "next/image";
import {
  ArrowUpRightIcon,
  ChartLineUpIcon,
  GameControllerIcon,
  GavelIcon,
  RocketLaunchIcon,
  SparkleIcon,
  StrategyIcon,
} from "@phosphor-icons/react";
import { BlurText } from "../ui/BlurText";
import EventLinkPopover from "../ui/EventLinkPopover";

const experiences = [
  {
    id: "gaming-arena",
    title: "Gaming Arena",
    description:
      "Gaming Arena is a high-energy e-sports battle where skill, strategy and teamwork collide. Compete in BGMI, Valorant and Free Fire through online qualifiers and aim for the live LAN Finals or E-Sammelan.",
    highlight: "Play to win",
    tags: ["Gaming", "Competition"],
    icon: GameControllerIcon,
    image: "/events/gamingarena.webp",
    imageAlt: "Students taking part in a competition",
    brochureHref:
      "https://drive.google.com/file/d/1_F5n57wO37PyZ-XdQV8WCj2TZVrny23R/view?usp=drivesdk",
    registration: {
      type: "link" as const,
      href: "https://forms.gle/4UE1mQo8mz5ywepY9",
    },
  },
  {
    id: "ignite-case",
    title: "Ignite Case",
    description:
      "A strategic and entrepreneurial competition where teams tackle real-world challenges. From online to offline rounds, participants test their problem-solving, strategic thinking and communication skills to turn ideas into impactful solutions.",
    highlight: "Think strategically",
    tags: ["Strategy", "Case challenge"],
    icon: StrategyIcon,
    image: "/events/ignitecase.webp",
    imageAlt: "Participants at the E-Sammelan entrepreneurship summit",
    brochureHref:
      "https://drive.google.com/file/d/1ZjLNwpC_hUpxtDk8ls_cJaN50PdSFeCI/view?usp=drivesdk",
    registration: {
      type: "link" as const,
      href: "https://unstop.com/o/d0wOmRi?lb=s2rmgi9B&utm_medium=Share&utm_source=ecellgco2916&utm_campaign=Competitions",
    },
  },
  {
    id: "startup-expo",
    title: "StartupExpo",
    description:
      "Startup Expo is a platform to showcase innovative ideas and entrepreneurial talent. During E-Sammelan 2026, startups present prototypes, business models and visions to judges, peers and visitors, gaining recognition and feedback.",
    highlight: "Pitch your idea",
    tags: ["Startups", "Pitch"],
    icon: RocketLaunchIcon,
    image: "/events/startupexpo.webp",
    imageAlt: "A speaker presenting on stage at E-Sammelan",
    brochureHref:
      "https://drive.google.com/file/d/1C3DUqfpmNOj1mdS3YpmKY3X46QmgsZtX/view?usp=drivesdk",
    registration: {
      type: "options" as const,
      options: [
        {
          label: "College",
          href: "https://docs.google.com/forms/d/e/1FAIpQLSdTvHAftyZ_kKQmu11XVZ9I2LO_FEbcYGfKHHGGh2tLM9r6HA/viewform",
        },
        {
          label: "School",
          href: "https://docs.google.com/forms/d/e/1FAIpQLSf7oWides65u7V80cHvgkec7Fc5HH8Ym81YjA6eCaq-o6Jgiw/viewform?usp=send_form",
        },
      ],
    },
  },
  {
    id: "trade-verse",
    title: "Trade Verse",
    description:
      "A market simulation where strategy meets uncertainty. Teams navigate auctions, trades and unexpected market shifts, making calculated decisions to build the strongest portfolio and emerge as the ultimate market leaders.",
    highlight: "Trade smart",
    tags: ["Trading", "Market strategy"],
    icon: ChartLineUpIcon,
    image: "/events/tradeverse.webp",
    imageAlt: "Students taking part in an E-Sammelan activity",
    brochureHref:
      "https://drive.google.com/file/d/1yEvM0CrizRqdzkBGihjnUO-bTPr8DU4U/view?usp=drivesdk",
    registration: {
      type: "link" as const,
      href: "https://forms.gle/3GmQQMea52XMaow16",
    },
  },
  {
    id: "ipl-auction",
    title: "IPL Auction",
    description:
      "A fast-paced, strategy-driven event where teams step into the shoes of franchise owners and build their dream squad with limited budgets. With rounds of auctions, puzzles and knowledge quizzes, every bid tests your cricket knowledge and tactical skill.",
    highlight: "Build your team",
    tags: ["Auction", "Team building"],
    icon: GavelIcon,
    image: "/events/iplauction.webp",
    imageAlt: "Students competing in an E-Sammelan event",
    brochureHref:
      "https://drive.google.com/drive/folders/1A_P5Q9qcm4QIyc4R9GXHAPKA_LUnNM9z",
    registration: {
      type: "link" as const,
      href: "https://forms.gle/s6EMD4e4hESckD4n8",
    },
  },
];

export default function Event() {
  return (
    <section id="events" className="bg-[#040404] pb-16 sm:pb-24 relative">
      <div className="pointer-events-none absolute inset-0 bg-[url('/bg/star.png')] bg-cover bg-bottom" />

      <div className="mx-auto w-full max-w-6xl px-4 pt-12 text-center sm:px-8 sm:pt-16 relative z-10">
        <div className="mb-4 inline-flex items-center gap-3 rounded-full border border-neutral-800 bg-neutral-900/80 px-4 py-2 text-sm text-neutral-200">
          <SparkleIcon
            size={18}
            weight="fill"
            className="text-red-400"
            aria-hidden="true"
          />
          <span className="h-4 w-px bg-neutral-700" aria-hidden="true" />
          <span>The Lineup</span>
        </div>
        <h2 className="flex flex-wrap justify-center gap-x-2 text-3xl font-bold tracking-tight sm:text-5xl">
          <BlurText
            text="Events at"
            as="span"
            className="text-neutral-100"
          />
          <BlurText
            text="E-SAMMELAN"
            as="span"
            className="bg-linear-to-r from-[#8b0000] via-[#c4503f] to-[#fbb08a] bg-clip-text font-fs text-transparent"
          />
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-neutral-400 sm:text-lg">
          Compete, create, pitch, and trade across experiences built to
          challenge your ideas and celebrate your ambition.
        </p>
        <nav
          aria-label="Jump to an event"
          className="mx-auto mt-6 flex max-w-3xl flex-wrap justify-center gap-2"
        >
          {experiences.map((experience) => {
            const EventIcon = experience.icon;

            return (
              <a
                key={experience.id}
                href={`#${experience.id}`}
                className="inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900 px-4 py-2 text-sm text-neutral-300 transition-colors hover:border-red-400/60 hover:bg-neutral-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
              >
                <EventIcon size={16} aria-hidden="true" />
                {experience.title}
              </a>
            );
          })}
        </nav>
      </div>
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 pt-8 sm:gap-6 sm:px-8 sm:pt-10">
        {experiences.map((experience, index) => {
          const imageComesFirst = index % 2 === 0;
          const EventIcon = experience.icon;
          const registration = experience.registration;

          return (
            <article
              id={experience.id}
              key={experience.title}
              className="event-card event-card-border group sticky top-16 scroll-mt-24 overflow-hidden text-neutral-100 shadow-[0_20px_70px_rgba(0,0,0,0.35)] sm:top-20 sm:scroll-mt-28"
              style={{ zIndex: index + 1 }}
            >
              <div className="grid md:grid-cols-2">
                <div
                  className={`flex flex-col p-4 sm:p-6 lg:p-7 ${
                    imageComesFirst ? "md:order-2" : "md:order-1"
                  }`}
                >
                  <div>
                    <h3 className="flex items-center gap-1 text-2xl font-semibold tracking-tight sm:text-3xl">
                      <span className="flex size-12 shrink-0 items-center justify-center text-red-400">
                        <EventIcon
                          size={30}
                          weight="duotone"
                          aria-hidden="true"
                        />
                      </span>
                      <BlurText
                        text={experience.title}
                        as="span"
                      />
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed font-semibold text-neutral-200 sm:text-lg">
                      {experience.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {experience.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-neutral-700 bg-neutral-900 px-3 py-1 text-xs text-neutral-200 sm:text-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="my-4 border-t border-neutral-800 sm:my-5" />

                  <div className="flex flex-wrap items-center gap-3">
                    {registration?.type === "link" ? (
                      <a
                        href={registration.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-red-500 py-1.5 pl-4 pr-1.5 text-sm font-semibold text-neutral-950 transition-colors hover:bg-red-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-300"
                      >
                        Register Now
                        <span className="flex size-7 items-center justify-center rounded-full bg-white text-neutral-950">
                          <ArrowUpRightIcon
                            size={16}
                            weight="bold"
                            aria-hidden="true"
                          />
                        </span>
                      </a>
                    ) : registration?.type === "options" ? (
                      <EventLinkPopover
                        options={registration.options}
                      />
                    ) : (
                      <button
                        type="button"
                        disabled
                        title="Registration link will be added later"
                        className="inline-flex items-center gap-2 rounded-full bg-red-500 py-1.5 pl-4 pr-1.5 text-sm font-semibold text-neutral-950 disabled:cursor-not-allowed"
                      >
                        Register Now
                        <span className="flex size-7 items-center justify-center rounded-full bg-white text-neutral-950">
                          <ArrowUpRightIcon
                            size={16}
                            weight="bold"
                            aria-hidden="true"
                          />
                        </span>
                      </button>
                    )}
                    {experience.brochureHref && (
                      <a
                        href={experience.brochureHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-neutral-700 px-4 py-2 text-sm font-semibold text-neutral-200 transition-colors hover:border-red-400/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-300"
                      >
                        Brochure
                        <ArrowUpRightIcon
                          size={16}
                          weight="bold"
                          aria-hidden="true"
                        />
                      </a>
                    )}
                    <span className="ml-auto rounded-full bg-neutral-900 px-3 py-1 text-xs text-neutral-200 sm:text-sm">
                      {experience.highlight}
                    </span>
                  </div>
                </div>

                <div
                  className={`p-3 sm:p-4 md:min-h-72 ${
                    imageComesFirst ? "md:order-1" : "md:order-2"
                  }`}
                >
                  <div className="relative aspect-[1.85/1] overflow-hidden rounded-xl md:h-full md:min-h-64 md:aspect-auto">
                    <Image
                      src={experience.image}
                      alt={experience.imageAlt}
                      fill
                      sizes="(max-width: 767px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 md:group-hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
