"use client";

import { motion, useInView } from "motion/react";
import Navbar from "../ui/Navbar";
import { CaretDownIcon } from "@phosphor-icons/react";
import { useRef } from "react";

export default function Hero() {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    amount: 0.35,
    margin: "0px",
  });

  return (
    <motion.div
      className="bg-neutral-950 "
      ref={ref}
      animate={{
       
        borderRadius: isInView ? "2rem" : 0, // rounded-4xl → rounded-0
      }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      <Navbar />

      <motion.div
        className="flex h-[calc(100dvh-4rem)] flex-col px-4 sm:px-8"
        initial={{ opacity: 0, y: 0 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ amount: 0.3 }}
        transition={{ duration: 0.2, ease: "easeInOut" }}
      >
        {/* Upper div: fills the free space, centers its content */}
        <div className="flex flex-col flex-1 items-center  justify-center ">
          <h1 className="text-sm tracking-widest font-normal text-red-200 px-[18px] py-[4px]  border border-red-600 bg-neutral-400/10 rounded-xs mb-8 sm:mb-4">
            E-CELL GCOEA PRESENTS
          </h1>

          <h1 className="bg-linear-to-r from-[#8b0000] via-[#c4503f] to-[#fbb08a] bg-clip-text text-center text-[10.5dvw] font-bold uppercase leading-none tracking-wide text-transparent font-fs">
            ESAMMELAN'26
          </h1>

          <h1 className="text-sm sm:text-lg tracking-tight font-semibold text-neutral-200 max-w-lg sm:max-w-xl text-center px-4 sm:px-0 mt-2">
            A celebration of talent, technology and creativity. Take part in
            competitions, learn from industry speakers and connect with students
            from across the region.
          </h1>

          <button className="rounded-xl px-3 py-1 mt-8 bg-red-500 text-neutral-900 tracking-tight font-semibold text-lg ">
            View Events
          </button>
        </div>

        {/* Bottom div: stays at the end of the container */}
        <div className="text-neutral-400 flex items-end justify-between pb-6">
          <p>Radiate The Cascade</p>
          <p
            className="flex animate-bounce items-center gap-2"
            aria-label="Scroll down"
          >
            <CaretDownIcon size={32} />
          </p>
          <div className="text-right">
            <p className="text-neutral-200 text-xl">20th December 2026</p>
            <p>GCoEA, Amravati</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
