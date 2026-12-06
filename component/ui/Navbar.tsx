import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react";

export default function Navbar() {
  return (
    <div className="flex justify-between px-4 sm:px-8 items-center h-16 ">
      <div className="hidden sm:block">
        <ul className="flex flex-row gap-4 items-center">
          <li className="text-neutral-400 tracking-tight font-normal">
            <Link href="#events">Events</Link>
          </li>
          <li className="text-neutral-400 tracking-tight font-normal">
            <Link href="#speakers">Speakers</Link>
          </li>
          <li className="text-neutral-400 tracking-tight font-normal">
            <Link href="#glimpse">Glimpse</Link>
          </li>
        </ul>
      </div>
      <div className="text-neutral-200">
       <span className="hidden sm:block whitespace-nowrap text-xs font-semibold tracking-tight sm:text-sm md:text-base lg:text-lg xl:text-xl">Government College Of Engineering, Amravati</span>
       <span className="sm:hidden font-mono text-lg font-bold tracking-wide text-red-200">GCOEA</span>
      </div>
      <div>
        <ul className="flex flex-row sm:gap-4 items-center">
          <li className="hidden sm:block text-red-500 tracking-tight font-normal underline underline-offset-4">
            <Link href="/brochure">Brochure</Link>
          </li>
          <li className="text-neutral-900 tracking-tight font-semibold text-lg rounded-sm">
            <button className="flex items-center gap-1 px-2 py-1 bg-red-500 rounded-lg">
              Register Now
              <span className="flex items-center justify-center bg-white rounded-sm">
                <ArrowUpRightIcon size={18} />
              </span>
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
}
