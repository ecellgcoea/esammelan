import Link from "next/link";

export default function Navbar() {
  return (
    <div className="flex justify-between px-4 sm:px-8 items-center h-16 ">
      <div className="hidden sm:block">
        <ul className="flex flex-row gap-4 items-center">
          <li className="text-neutral-400 tracking-tight font-normal">
            Events
          </li>
          <li className="text-neutral-400 tracking-tight font-normal">
            Speakers
          </li>
          <li className="text-neutral-400 tracking-tight font-normal">
            Glimpse
          </li>
        </ul>
      </div>
      <div className="text-xl font-black tracking-tighter text-neutral-200 font-orbitron">
        ESAMMELAN
        </div>
      <div>
        <ul className="flex flex-row sm:gap-4 items-center">
          <li className="hidden sm:block text-red-500 tracking-tight font-normal underline underline-offset-4">
            <Link href="/brochure">Brochure</Link>
          </li>
          <li className="text-neutral-900 tracking-tight font-semibold text-lg rounded-sm">
            <button className="px-2 bg-red-500">Register Now</button>
          </li>
        </ul>
      </div>
    </div>
  );
}
