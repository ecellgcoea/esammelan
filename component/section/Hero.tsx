"use client";
import Lightfall from "@/components/Lightfall";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import Navbar from "../ui/Navbar";
import { CaretDownIcon } from "@phosphor-icons/react";
import { useRef } from "react";

/* Shared palette: reuse across the whole page */
const INK = "#1a0504"; // dark red-black, also the start colour of the next section

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion() ?? false;

  const isInView = useInView(ref, {
    amount: 0.35,
    margin: "0px",
  });

  // Streaks dim as the next (red) section arrives, so the hand-off is smooth
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const streakOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);

  // Staggered entrance: pill -> title -> paragraph -> button
  const enter = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: "easeOut" as const },
        };

  return (
    <motion.div
      className="relative overflow-hidden"
      style={{ backgroundColor: INK }}
      ref={ref}
      animate={{
        borderRadius: isInView ? "2rem" : 0,
      }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      {/* ---------- Background ---------- */}
      <motion.div
        className="absolute inset-0 z-0 overflow-hidden"
        style={{ opacity: reduceMotion ? 1 : streakOpacity }}
      >
        <Lightfall
          colors={["#9B2016", "#BD4838", "#ED9876"]}
          backgroundColor="#ff4d1a"
          speed={0.65}
          streakCount={3}
          streakWidth={1}
          twinkle={0.6}
          backgroundGlow={0.08}
          headGlow={0.45}
          bloom={0.2}
          mouseInteraction
          holdToWarp
          intro
          streakLength={1.5}
          density={0.4}
          glow={1}
          depth={1.4}
          zoom={2.2}
          mouseStrength={0.4}
          mouseRadius={0.45}
          lens={0.5}
          fade={0}
          lightMode={false}
          mixBlendMode="screen"
          dpr={1}
          style={{ width: "100%", height: "100%" }}
        />
      </motion.div>

      {/* 1. Vignette: calms the streaks behind the headline + paragraph,
             keeps them vivid at the edges */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 55% 42% at 50% 52%, rgba(10,4,4,0.78) 0%, rgba(10,4,4,0.4) 55%, transparent 100%)",
        }}
      />

      {/* 2. Bottom seam: fades into the same dark tone the next section starts with */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-40"
        style={{
          background: `linear-gradient(to bottom, transparent, ${INK})`,
        }}
      />

      {/* ---------- Content ---------- */}
      <div className="relative z-10">
        <Navbar />

        <motion.div
          className="flex h-[calc(100dvh-4rem)] flex-col px-4 sm:px-8"
          initial={{ opacity: 0, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.3 }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
        >
          {/* Upper div: fills the free space, centers its content */}
          <div className="flex flex-1 flex-col items-center justify-center">
            {/* Pill: translucent + blur so streaks diffuse behind it */}
            <motion.p
              {...enter(0)}
              className="event-card-border relative mb-8 inline-flex bg-black/30 px-[18px] py-[4px] text-sm font-normal tracking-widest text-red-200 backdrop-blur-md sm:mb-4"
            >
              E-CELL GCOEA PRESENTS
            </motion.p>

            {/* Title: same gradient, plus a soft same-hue glow so it looks
                emitted by the scene instead of pasted on */}
            <motion.h1
              className="font-fs bg-linear-to-r from-[#8b0000] via-[#c4503f] to-[#fbb08a] bg-clip-text text-center text-[10.5dvw] font-bold uppercase leading-none tracking-wide text-transparent"
              style={{
                filter: "drop-shadow(0 0 28px rgba(255, 80, 40, 0.3))",
              }}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            >
              ESAMMELAN'26
            </motion.h1>

            {/* Paragraph: warm off-white, soft dark halo, narrower so the
                vignette fully covers it. (Changed from h1 to p: one h1 per page) */}
            <motion.p
              {...enter(0.25)}
              className="mt-2 max-w-lg px-4 text-center text-sm font-semibold tracking-tight text-[#e9d9d2] sm:max-w-xl sm:px-0 sm:text-lg"
              style={{ textShadow: "0 0 14px rgba(10,4,4,0.95), 0 0 4px rgba(10,4,4,0.8)" }}
            >
              A celebration of talent, technology and creativity. Take part in
              competitions, learn from industry speakers and connect with
              students from across the region.
            </motion.p>

            {/* Button: glow + hover/tap feedback */}
            <motion.button
              {...enter(0.4)}
              whileHover={reduceMotion ? undefined : { scale: 1.05 }}
              whileTap={reduceMotion ? undefined : { scale: 0.97 }}
              className="mt-8 rounded-xl bg-red-500 px-3 py-1 text-lg font-semibold tracking-tight text-neutral-900 shadow-[0_0_30px_rgba(255,60,40,0.45)] transition-shadow hover:shadow-[0_0_44px_rgba(255,80,50,0.7)]"
            >
              View Events
            </motion.button>
          </div>

          {/* Bottom div: stays at the end of the container */}
          <div className="flex items-end justify-between pb-6 text-neutral-400">
            <p className="pl-2">Radiate The Cascade</p>
            <p
              className="flex animate-bounce items-center gap-2 motion-reduce:animate-none"
              aria-label="Scroll down"
            >
              <CaretDownIcon size={32} />
            </p>
            <div className="text-right">
              <p className="text-xl text-neutral-200">20th December 2026</p>
              <p>GCoEA, Amravati</p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}