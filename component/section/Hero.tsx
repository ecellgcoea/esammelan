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
import {
  FacebookLogoIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
  YoutubeLogoIcon,
} from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";

const INK = "#1a0504";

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

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const backgroundVideoRef = useRef<HTMLVideoElement>(null);

  // Start with the video so mobile devices don't briefly initialize the shader.
  const [isMobileViewport, setIsMobileViewport] = useState(true);
  const reduceMotion = useReducedMotion() ?? false;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const updateViewport = () => {
      const isMobile = mediaQuery.matches;
      setIsMobileViewport(isMobile);

      if (isMobile && !reduceMotion) {
        backgroundVideoRef.current?.play().catch((error: unknown) => {
          console.error(
            "Unable to start the Lightfall background video.",
            error,
          );
        });
      } else {
        backgroundVideoRef.current?.pause();
      }
    };

    updateViewport();
    mediaQuery.addEventListener("change", updateViewport);

    return () => mediaQuery.removeEventListener("change", updateViewport);
  }, [reduceMotion]);

  const isInView = useInView(ref, {
    amount: 0.35,
    margin: "0px",
  });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const streakOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);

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
      ref={ref}
      className="relative overflow-hidden"
      style={{ backgroundColor: INK }}
      animate={{ borderRadius: isInView ? "2rem" : 0 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      <div className="absolute inset-0 z-0 overflow-hidden bg-[#020000] md:hidden">
        <video
          ref={backgroundVideoRef}
          id="lightfall-background-video"
          className="absolute inset-0 h-full w-full object-cover object-center"
          autoPlay={!reduceMotion && isMobileViewport}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src="/bg/lightfall.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Shader background for larger screens */}
      {!isMobileViewport && (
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
      )}

      {/* Darkens the center behind the text */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 65% 48% at 50% 52%, rgba(10,4,4,0.78) 0%, rgba(10,4,4,0.4) 55%, transparent 100%)",
        }}
      />

      {/* Fades into the next section */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-40"
        style={{
          background: `linear-gradient(to bottom, transparent, ${INK})`,
        }}
      />

      {/* Page content */}
      <div className="relative z-10">
        <Navbar />

        <motion.div
          className="flex min-h-[calc(100svh-4rem)] flex-col sm:min-h-[calc(100dvh-4rem)]"
          initial={{ opacity: 0, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.3 }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
        >
          <div className="flex flex-1 flex-col items-center justify-center">
            <motion.p
              {...enter(0)}
              className="event-card-border relative mb-[32px] inline-flex bg-black/30 px-[16px] py-[4px] text-[14px] font-normal tracking-widest text-red-200 backdrop-blur-md sm:mb-[24px] sm:px-[18px] sm:text-[16px] sm:tracking-widest"
            >
              E-CELL GCOEA PRESENTS
            </motion.p>

            <motion.h1
              className="font-fs bg-linear-to-r from-[#8b0000] via-[#c4503f] to-[#fbb08a] bg-clip-text text-center text-[clamp(2.25rem,10.75vw,8rem)] font-medium uppercase leading-none tracking-tight text-transparent"
              style={{
                filter: "drop-shadow(0 0 28px rgba(255, 80, 40, 0.25))",
              }}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            >
              ESAMMELAN&apos;26
            </motion.h1>

            <motion.p
              {...enter(0.25)}
              className="mt-[8px] sm:mt-[0px] text-center text-[16px] leading-snug font-medium tracking-normal text-[#e9d9d2] sm:max-w-xl sm:text-lg"
              style={{
                textShadow:
                  "0 0 14px rgba(10,4,4,0.95), 0 0 4px rgba(10,4,4,0.8)",
              }}
            >
              A celebration of talent, technology and creativity. Take part in
              competitions, learn from industry speakers and connect with
              students from across the region.
            </motion.p>

            <motion.div
              {...enter(0.35)}
              className="mt-7 w-full max-w-3xl px-4 sm:px-0"
            >
              <div
                role="group"
                aria-label="Event information"
                className="grid gap-2 rounded-2xl border border-white/10 bg-black/50 p-2 backdrop-blur-md sm:grid-cols-3"
              >
                <div className="flex min-h-20 flex-col justify-center rounded-xl bg-[#171717] px-4 py-3 text-left">
                  <p className="text-xs text-neutral-400">Date</p>
                  <p className="mt-1 text-base font-semibold text-neutral-100">
                    20th December
                  </p>
                </div>
                <div className="flex min-h-20 flex-col justify-center rounded-xl bg-[#171717] px-4 py-3 text-left">
                  <p className="text-xs text-neutral-400">Venue</p>
                  <p className="mt-1 text-base font-semibold text-neutral-100">
                    GCOE, Amravati
                  </p>
                </div>
                <div className="flex min-h-20 flex-col justify-center rounded-xl bg-[#171717] px-4 py-3 text-left">
                  <p className="text-xs text-neutral-400">Social links</p>
                  <ul className="mt-2 flex items-center gap-4">
                    {socialLinks.map(({ name, href, icon: Icon }) => (
                      <li key={name}>
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={name}
                          title={name}
                          className="text-neutral-300 transition-colors hover:text-red-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-300"
                        >
                          <Icon size={22} weight="fill" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="flex flex-col items-center gap-2 pb-5 text-center text-sm text-neutral-400 sm:flex-row sm:items-end sm:justify-between sm:pb-6 sm:text-base sm:text-left">
            <p className="hidden pl-2 sm:block">Radiate The Cascade</p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
