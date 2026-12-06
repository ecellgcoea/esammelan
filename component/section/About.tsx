"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { SparkleIcon } from "@phosphor-icons/react";
import { BlurText } from "../ui/BlurText";
const imageOptions = {
  compete: {
    label: "Compete",
    description:
      "Put your strategy to the test, take on challenges, and enjoy the thrill of friendly competition.",
    src: "/about/compete.webp",
  },
  experience: {
    label: "Experience",
    description:
      "Explore interactive activities, connect with new people, and make every moment count.",
    src: "/about/experience.webp",
  },
  inspired: {
    label: "Get Inspired",
    description:
      "Hear fresh perspectives from speakers and leave with ideas that stay with you.",
    src: "/about/inspired.webp",
  },
} as const;
const imageOptionIds = ["compete", "experience", "inspired"] as const;

export default function About() {
  const [selectedImage, setSelectedImage] =
    useState<(typeof imageOptionIds)[number]>("compete");
  const prefersReducedMotion = useReducedMotion();
  const activeImage = imageOptions[selectedImage];

  useEffect(() => {
    if (prefersReducedMotion) return;

    const intervalId = window.setInterval(() => {
      setSelectedImage((currentImage) => {
        const currentIndex = imageOptionIds.indexOf(currentImage);
        return imageOptionIds[(currentIndex + 1) % imageOptionIds.length];
      });
    }, 1500);

    return () => window.clearInterval(intervalId);
  }, [prefersReducedMotion, selectedImage]);

  return (
    <div className="relative isolate flex min-h-screen flex-col justify-center overflow-hidden bg-linear-180 from-neutral-950 via-neutral-950 to-black px-4 py-12 sm:px-8 sm:py-16">
      <video
        aria-hidden="true"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="pointer-events-none absolute inset-0 z-0 size-full object-cover opacity-100 sm:opacity-70 motion-reduce:hidden"
      >
        <source src="/bg/about.webm" type="video/webm" />
      </video>
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-neutral-950/55"
      />
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="mx-auto mb-8 flex max-w-4xl flex-col items-center justify-center gap-8 text-center sm:mb-10 sm:gap-5">
          <div className="mb-4 inline-flex items-center gap-3 rounded-full border border-neutral-800 bg-neutral-900/80 px-4 py-2 text-sm text-neutral-200">
            <SparkleIcon
              size={18}
              weight="fill"
              className="text-red-400"
              aria-hidden="true"
            />
            <span className="h-4 w-px bg-neutral-700" aria-hidden="true" />
            <span>About</span>
          </div>

          <h1 className="flex flex-wrap justify-center gap-x-[0.28em] text-5xl font-bold tracking-tight text-neutral-100 text-pretty sm:text-6xl">
            <BlurText text="Inside" as="span" />
            <BlurText
              text="E-sammelan"
              as="span"
              className="whitespace-nowrap bg-linear-to-r from-[#8b0000] via-[#c4503f] to-[#fbb08a] bg-clip-text font-fs text-transparent"
            />
          </h1>
          <h1 className="flex w-full flex-col items-center text-xl text-balance">
            <BlurText
              text="Where Ideas Meet Opportunity."
              as="span"
              className="w-full justify-center font-semibold text-neutral-300"
            />
            <BlurText
              text="Bold ideas, spirited competition, immersive experiences, and inspiring voices—all in one unforgettable gathering."
              as="span"
              className="w-full justify-center text-neutral-400"
            />
          </h1>
        </div>
        <div className="mx-auto mb-6 w-fit rounded-lg bg-neutral-900 px-4 py-2 text-neutral-300 sm:mb-8">
          <div
            className="flex flex-row justify-around items-center gap-2 sm:gap-6"
            role="group"
            aria-label="Choose an image"
          >
            {imageOptionIds.map((id) => {
              const option = imageOptions[id];

              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={selectedImage === id}
                  onClick={() => setSelectedImage(id)}
                  className={`rounded-sm px-3 py-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400 ${
                    selectedImage === id
                      ? "bg-neutral-800 text-white"
                      : "hover:bg-neutral-800/60"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
        <div className="flex h-full flex-row items-center justify-center">
          <div className="relative aspect-video w-full max-w-sm overflow-hidden  sm:max-w-2xl">
            <AnimatePresence mode="sync">
              <motion.div
                key={selectedImage}
                className="absolute inset-0"
                initial={{
                  opacity: 0,
                  y: prefersReducedMotion ? 0 : 10,
                  scale: prefersReducedMotion ? 1 : 1.03,
                }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{
                  opacity: 0,
                  y: prefersReducedMotion ? 0 : -10,
                  scale: prefersReducedMotion ? 1 : 0.97,
                }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.5,
                  ease: "easeInOut",
                }}
              >
                <Image
                  src={activeImage.src}
                  alt={activeImage.label}
                  fill
                  sizes="(max-width: 640px) 100vw, 672px"
                  className="object-cover"
                  loading="eager"
                />
                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-neutral-950/95 via-neutral-950/70 to-transparent px-4 pb-4 pt-8 text-left sm:px-6 sm:pb-6 sm:pt-10">
                  <p className="max-w-xl text-xs leading-relaxed text-neutral-200 sm:text-sm">
                    {activeImage.description}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
