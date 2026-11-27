"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

const imageOptions = {
  complete: { label: "Complete", src: "/compete.jpeg" },
  experience: { label: "Experience", src: "/experince.jpeg" },
  inspired: { label: "Get inspired", src: "/inspired.jpeg" },
} as const;
const imageOptionIds = ["complete", "experience", "inspired"] as const;

export default function About() {
  const [selectedImage, setSelectedImage] =
    useState<(typeof imageOptionIds)[number]>("complete");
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
    <div className="flex min-h-screen flex-col justify-center bg-neutral-950 px-4 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto w-full max-w-6xl">
        <div className="mx-auto mb-8 flex max-w-4xl flex-col items-center justify-center gap-4 text-center sm:mb-10 sm:gap-5">
          <h1 className="text-5xl sm:text-6xl text-balance font-bold text-neutral-100 tracking-tight">
            Welcome to <span className="text-red-500 underline font-orbitron">E-sammelan</span>{" "}
          </h1>
          <h1 className="text-xl text-balance">
            <span className="text-neutral-300 font-semibold">
              Where Ideas Meet Opportunity.{""}
            </span>
            .
            <span className="text-neutral-400">
              Bold ideas, spirited competition, immersive experiences, and
              inspiring voices—all in one unforgettable gathering.
            </span>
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
          <div className="relative aspect-video w-full max-w-sm overflow-hidden rounded-sm sm:max-w-2xl">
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
                  className="object-cover border-5 sm:border-10 border-neutral-800"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
