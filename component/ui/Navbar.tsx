import Link from "next/link";
import EventLinkPopover from "./EventLinkPopover";

const eventOptions = [
  { label: "Gaming Arena", href: "#gaming-arena" },
  { label: "Ignite Case", href: "#ignite-case" },
  { label: "Startup Expo", href: "#startup-expo" },
  { label: "Trade Verse", href: "#trade-verse" },
  { label: "IPL Auction", href: "#ipl-auction" },
];

const navLinkClassName =
  "transition-colors hover:text-red-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-400";

export default function Navbar() {
  return (
    <div className="flex justify-between px-4 sm:px-8 items-center h-16 ">
      <div className="hidden sm:block">
        <ul className="flex flex-row gap-4 items-center">
          <li className="text-neutral-400 tracking-tight font-normal">
            <Link className={navLinkClassName} href="#events">
              Events
            </Link>
          </li>
          <li className="text-neutral-400 tracking-tight font-normal">
            <Link className={navLinkClassName} href="#speakers">
              Speakers
            </Link>
          </li>
          <li className="text-neutral-400 tracking-tight font-normal">
            <Link className={navLinkClassName} href="#glimpse">
              Glimpse
            </Link>
          </li>
        </ul>
      </div>
      <div className="text-neutral-200">
       <span className="hidden sm:block whitespace-nowrap text-xs font-semibold tracking-tight sm:text-sm md:text-base lg:text-lg xl:text-xl">Government College Of Engineering, Amravati</span>
       <span className="sm:hidden font-mono text-lg font-bold tracking-wide text-red-200">GCOEA</span>
      </div>
      <div>
        <ul className="flex flex-row sm:gap-4 items-center">
          <li className="text-neutral-900 tracking-tight font-semibold text-lg rounded-sm">
            <EventLinkPopover
              options={eventOptions}
              title="Choose an event"
              external={false}
              triggerVariant="navbar"
              side="bottom"
              align="end"
            />
          </li>
        </ul>
      </div>
    </div>
  );
}
