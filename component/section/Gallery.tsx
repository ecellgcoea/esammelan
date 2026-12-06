"use client";

import Image from "next/image";
import { SparkleIcon, XIcon } from "@phosphor-icons/react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { BlurText } from "../ui/BlurText";
import { useEffect, useRef, useState } from "react";

export type GalleryImage = {
  id: string;
  src: string;
  alt: string;
  description: string;
};

export const galleryItems: GalleryImage[] = [
  {
    id: "mg-3045",
    src: "/glimpse/_MG_3045.JPG.jpeg",
    alt: "Participants gathered at the E-Sammelan stage",
    description: "A packed house for the E-Sammelan celebration.",
  },
  {
    id: "mg-2755",
    src: "/glimpse/_MG_2755.JPG.jpeg",
    alt: "Students attending an E-Sammelan event",
    description: "A room full of ideas, energy, and shared experiences.",
  },
  {
    id: "mg-2503",
    src: "/glimpse/_MG_2503.JPG.jpeg",
    alt: "Participants at the Bid and Build event",
    description: "Teams put their ideas and strategy to the test.",
  },
  {
    id: "mg-2401",
    src: "/glimpse/_MG_2401.JPG.jpeg",
    alt: "E-Sammelan participants gathered outside the venue",
    description: "The E-Sammelan community, together in one place.",
  },
  {
    id: "mg-2372",
    src: "/glimpse/_MG_2372.JPG.jpeg",
    alt: "A moment from the E-Sammelan event",
    description: "Shared moments make the summit memorable.",
  },
  {
    id: "mg-2363",
    src: "/glimpse/_MG_2363.JPG.jpeg",
    alt: "Participants at the E-Sammelan welcome arch",
    description: "A warm welcome to a day of ideas and connection.",
  },
  {
    id: "main",
    src: "/glimpse/main.jpeg",
    alt: "A scene from the E-Sammelan summit",
    description: "A glimpse into the energy of E-Sammelan.",
  },
  {
    id: "img-2553",
    src: "/glimpse/IMG_2553.JPG.jpeg",
    alt: "Guests sharing a bouquet on the E-Sammelan stage",
    description: "Celebrating the people who make the event special.",
  },
  {
    id: "img-2364",
    src: "/glimpse/IMG_2364.JPG.jpeg",
    alt: "E-Sammelan guests and participants at the event",
    description: "Good ideas are even better when shared.",
  },
];

export const galleryRows = [
  galleryItems.slice(0, 5),
  galleryItems.slice(5),
];

export const galleryConfig = {
  heading: "Moments at",
  description:
    "A glimpse of the people, ideas, and experiences that bring our community together.",
  cardWidth: "w-[84vw] sm:w-[56vw] lg:w-[42vw] xl:w-[34vw]",
  cardGap: "gap-3 sm:gap-5",
  parallaxDistance: 180,
  secondRowOffset: 72,
};

export default function Gallery() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [activeImage, setActiveImage] = useState<GalleryImage | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const firstRowX = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -galleryConfig.parallaxDistance],
  );
  const secondRowX = useTransform(
    scrollYProgress,
    [0, 1],
    [-galleryConfig.secondRowOffset, 0],
  );

  useEffect(() => {
    if (!activeImage) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveImage(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeImage]);

  return (
    <section
      ref={sectionRef}
      id="glimpse"
      aria-labelledby="gallery-title"
      className="overflow-hidden bg-[#040404] pb-16 text-neutral-100 sm:pb-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 pt-12 sm:px-8 sm:pt-16">
        <div className="mb-4 inline-flex items-center gap-3 rounded-full border border-neutral-800 bg-neutral-900/80 px-4 py-2 text-sm text-neutral-200">
          <SparkleIcon
            size={18}
            weight="fill"
            className="text-red-400"
            aria-hidden="true"
          />
          <span className="h-4 w-px bg-neutral-700" aria-hidden="true" />
          <span>The Glimpse</span>
        </div>
        <div className="mt-4 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <h2
            id="gallery-title"
            className="flex max-w-4xl flex-wrap gap-x-[0.28em] text-left text-4xl leading-[0.98] font-bold tracking-tight text-neutral-100 text-pretty sm:text-6xl lg:text-7xl"
          >
            <BlurText text={galleryConfig.heading} as="span" />
            <BlurText
              text="E-sammelan"
              as="span"
              className="whitespace-nowrap bg-linear-to-r from-[#8b0000] via-[#c4503f] to-[#fbb08a] bg-clip-text font-fs text-transparent"
            />
          </h2>
          <div className="max-w-md text-left md:pb-1">
            <p className="text-sm leading-relaxed text-neutral-400 sm:text-lg">
              {galleryConfig.description}
            </p>
            <p className="mt-3 text-xs text-neutral-500">
              Scroll to explore. Select a photo to view it larger.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 space-y-4 sm:mt-10 sm:space-y-5">
        {galleryRows.map((row, rowIndex) => {
          const rowX = rowIndex === 0 ? firstRowX : secondRowX;

          return (
            <div
              key={rowIndex}
              className="gallery-scrollbar overflow-x-auto overscroll-x-contain"
            >
              <motion.div
                style={{ x: prefersReducedMotion ? 0 : rowX }}
                className={`flex w-max ${galleryConfig.cardGap} px-4 sm:px-8`}
              >
                {row.map((image, imageIndex) => (
                  <button
                    key={`${image.id}-${imageIndex}`}
                    type="button"
                    aria-label={`Enlarge image: ${image.alt}`}
                    aria-haspopup="dialog"
                    onClick={() => setActiveImage(image)}
                    className={`group relative block shrink-0 ${galleryConfig.cardWidth} aspect-video overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900 text-left shadow-[0_16px_50px_rgba(0,0,0,0.3)] outline-none transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-red-400/60 focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#040404]`}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 640px) 84vw, (max-width: 1024px) 56vw, 42vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-linear-to-t from-black/75 via-black/10 to-transparent"
                    />
                    <span className="absolute inset-x-0 bottom-0 p-3 text-xs leading-relaxed text-neutral-100 sm:p-4 sm:text-sm">
                      {image.description}
                    </span>
                  </button>
                ))}
              </motion.div>
            </div>
          );
        })}
      </div>

      <AnimatePresence>
        {activeImage && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`Image preview: ${activeImage.alt}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) setActiveImage(null);
            }}
          >
            <motion.div
              className="relative w-full max-w-6xl overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950 shadow-[0_24px_100px_rgba(0,0,0,0.65)]"
              initial={{
                opacity: 0,
                scale: prefersReducedMotion ? 1 : 0.96,
              }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{
                opacity: 0,
                scale: prefersReducedMotion ? 1 : 0.96,
              }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
            >
              <div className="relative aspect-video">
                <Image
                  src={activeImage.src}
                  alt={activeImage.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 1152px"
                  className="object-contain"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent px-4 pb-4 pt-10 sm:px-6 sm:pb-5">
                <p className="max-w-3xl text-xs leading-relaxed text-neutral-200 sm:text-sm">
                  {activeImage.description}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close image preview"
                onClick={() => setActiveImage(null)}
                className="absolute right-3 top-3 flex size-10 items-center justify-center rounded-full border border-neutral-700 bg-neutral-950/80 text-neutral-200 transition-colors hover:border-red-400/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
              >
                <XIcon size={20} aria-hidden="true" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
