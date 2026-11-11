
"use client"
import Navbar from "../ui/Navbar";
import { CaretDownIcon } from "@phosphor-icons/react";
export default function Hero() {
  return (
    <div className="bg-neutral-950">
      <Navbar />

      <div className="flex h-[calc(100dvh-4rem)] flex-col px-4 sm:px-8">
        {/* Upper div: fills the free space, centers its content */}
        <div className="flex flex-col flex-1 items-center  justify-center ">
          <h1 className="text-sm tracking-wide font-semibold text-neutral-300 px-4  border border-neutral-400 bg-neutral-400/10 rounded-xl mb-8 sm:mb-4">
            E-CELL GCOEA PRESENTS
          </h1>

          <h1 className="bg-linear-to-r from-[#8b0000] via-[#c4503f] to-[#fbb08a] bg-clip-text text-center text-[10.5dvw] font-bold uppercase leading-none tracking-tighter text-transparent font-orbitron">
            ESAMMELAN'26
          </h1>

          <h1 className="text-base tracking-tight font-semibold text-neutral-200 max-w-lg sm:max-w-xl text-center px-4 sm:px-0 mt-2">
            A celebration of talent, technology and creativity. Take part in
            competitions, learn from industry speakers and connect with students
            from across the region.
          </h1>

          <button className="px-3 py-1 mt-8 bg-red-500 text-neutral-900 tracking-tight font-semibold text-lg ">
            View Events
          </button>
        </div>

        {/* Bottom div: stays at the end of the container */}
        <div className="text-neutral-400 flex items-end justify-between pb-6">
          <p>Radiate The Cascade</p>
          <p className="flex animate-bounce items-center gap-2" aria-label="Scroll down">
            <CaretDownIcon size={32} />
          </p>
          <div className="text-right">
            <p>20th December 2026</p>
            <p>GCoEA, Amravati</p>
          </div>
        </div>
      </div>
    </div>
  );
}
