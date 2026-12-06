"use client";

import React, { useMemo } from "react";
import { motion, Variants, useReducedMotion } from "motion/react";

type Direction = "up" | "down" | "left" | "right" | "none";
type SplitType = "words" | "letters";
type TagType = "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";

export interface BlurTextProps {
  /** The text string to animate */
  text: string;
  /** Semantic HTML tag to render (defaults to "p") */
  as?: TagType;
  /** Tailwind CSS classes for styling the text */
  className?: string;
  /** Split animation by "words" or individual "letters" */
  animateBy?: SplitType;
  /** Direction the text slides from as it unblurs */
  direction?: Direction;
  /** Distance in pixels for the slide offset */
  offset?: number;
  /** Initial blur radius in pixels */
  blurAmount?: number;
  /** Initial scale (e.g., 1.05 for a camera focus-pull effect, 1 for none) */
  initialScale?: number;
  /** Duration of each individual word/letter animation in seconds */
  duration?: number;
  /** Delay between each word/letter in seconds */
  stagger?: number;
  /** Initial delay before the whole animation starts in seconds */
  delay?: number;
  /** Reverse the reveal order (-1 reveals last-to-first) */
  staggerDirection?: 1 | -1;
  /** "inView" triggers on scroll; "mount" triggers immediately on page load */
  trigger?: "inView" | "mount";
  /** If trigger="inView", whether to animate only once or every time it enters view */
  once?: boolean;
  /** Percentage of element visible (0 to 1) before triggering scroll animation */
  viewportAmount?: number;
}

export function BlurText({
  text,
  as = "p",
  className = "",
  animateBy = "words",
  direction = "up",
  offset = 12,
  blurAmount = 12,
  initialScale = 1,
  duration = 0.6,
  stagger,
  delay = 0.1,
  staggerDirection = 1,
  trigger = "inView",
  once = false,
  viewportAmount = 0.3,
}: BlurTextProps) {
  const shouldReduceMotion = useReducedMotion();

  // Default to faster stagger when animating individual letters
  const resolvedStagger = stagger ?? (animateBy === "letters" ? 0.025 : 0.08);

  // Split text into words (keeping spaces intact when splitting by letters)
  const words = useMemo(() => text.split(" "), [text]);

  // Calculate initial X/Y offsets based on direction
  const getInitialOffset = () => {
    if (shouldReduceMotion || direction === "none") return { x: 0, y: 0 };
    switch (direction) {
      case "up":
        return { x: 0, y: offset };
      case "down":
        return { x: 0, y: -offset };
      case "left":
        return { x: offset, y: 0 };
      case "right":
        return { x: -offset, y: 0 };
    }
  };

  const { x: initialX, y: initialY } = getInitialOffset();

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : resolvedStagger,
        staggerDirection,
        delayChildren: delay,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: {
      opacity: 0,
      filter: shouldReduceMotion ? "blur(0px)" : `blur(${blurAmount}px)`,
      x: initialX,
      y: initialY,
      scale: shouldReduceMotion ? 1 : initialScale,
    },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      x: 0,
      y: 0,
      scale: 1,
      transition: {
        duration: shouldReduceMotion ? 0.2 : duration,
        ease: [0.25, 0.4, 0.25, 1],
      },
    },
  };

  // Dynamically pick the motion HTML element
  const MotionTag = motion[as];

  // Configure either scroll-triggered or mount-triggered props
  const animationTriggerProps =
    trigger === "inView"
      ? {
          initial: "hidden",
          whileInView: "visible",
          viewport: { once, amount: viewportAmount },
        }
      : {
          initial: "hidden",
          animate: "visible",
        };

  return (
    <MotionTag
      aria-label={text}
      variants={containerVariants}
      {...animationTriggerProps}
      className={`flex flex-wrap gap-x-[0.28em] ${className}`}
    >
      {words.map((word, wordIndex) => {
        if (animateBy === "words") {
          return (
            <motion.span
              key={`${word}-${wordIndex}`}
              aria-hidden="true"
              variants={itemVariants}
              className="inline-block will-change-[transform,filter,opacity]"
            >
              {word}
            </motion.span>
          );
        }

        // Letter-by-letter mode: keep letters grouped inside word wrappers so words never break awkwardly across lines
        return (
          <span
            key={`${word}-${wordIndex}`}
            aria-hidden="true"
            className="inline-flex whitespace-nowrap"
          >
            {word.split("").map((char, charIndex) => (
              <motion.span
                key={`${char}-${charIndex}`}
                variants={itemVariants}
                className="inline-block will-change-[transform,filter,opacity]"
              >
                {char}
              </motion.span>
            ))}
          </span>
        );
      })}
    </MotionTag>
  );
}
