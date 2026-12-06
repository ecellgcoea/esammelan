"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

type ContactCardRevealProps = {
  children: ReactNode;
  className: string;
  delay: number;
};

export default function ContactCardReveal({
  children,
  className,
  delay,
}: ContactCardRevealProps) {
  const reduceMotion = useReducedMotion();
  const revealStyle = reduceMotion
    ? { opacity: 1, y: 0, filter: "blur(0px)" }
    : { opacity: 0, y: 24, filter: "blur(8px)" };

  return (
    <motion.article
      className={className}
      initial={revealStyle}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: reduceMotion ? 0 : 0.65,
        delay: reduceMotion ? 0 : delay,
        ease: "easeOut",
      }}
    >
      {children}
    </motion.article>
  );
}
