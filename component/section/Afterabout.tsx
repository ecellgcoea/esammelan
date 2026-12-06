import type { ReactNode } from "react";
import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";
import type { MotionValue } from "motion/react";

/* ---------- Palette (reuse these across the whole page) ---------- */
const COLORS = {
  ink: "#1a0504", // hero's dark red-black, used for the seam
  deep: "#5c0a06",
  red: "#cc0c0c",
  redDark: "#a30909",
  ember: "#7a1008", // unrevealed word colour
  peach: "#f5a37f",
};

const text =
  "“E-Sammelan'26 brings together exciting events and inspiring speaker sessions on one stage. Compete, learn from people who've been there, meet new faces and take home ideas that stay with you long after the day ends.”";

/* Subtle film grain (removes gradient banding). Inline SVG, no extra file. */
const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

type WordProps = {
  children: ReactNode;
  progress: MotionValue<number>;
  range: [number, number];
  reduceMotion: boolean;
};

function Word({ children, progress, range, reduceMotion }: WordProps) {
  // Dark ember -> white, so unrevealed words melt into the background
  const color = useTransform(progress, range, [COLORS.ember, "#ffffff"]);
  const blur = useTransform(progress, range, ["blur(4px)", "blur(0px)"]);

  return (
    <motion.span
      style={reduceMotion ? { color } : { color, filter: blur }}
      className="inline-block will-change-[color,filter]"
    >
      {children}&nbsp;
    </motion.span>
  );
}

export default function Afterabout() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const words = text.split(" ");
  const END = 0.8; // every word is fully lit by 80% of the scroll

  // Glow behind the text breathes in as the quote lights up
  const glowOpacity = useTransform(scrollYProgress, [0, 0.6, 1], [0.1, 0.55, 0.3]);
  // Background gently drifts slower than the text (parallax depth)
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);

  return (
    <section ref={ref} className="relative h-[120vh] sm:h-[150vh]">
      <div
        className="sticky top-0 flex h-screen items-center justify-center overflow-hidden rounded-t-3xl px-6"
        style={{ backgroundColor: COLORS.red }}
      >
        {/* 1. Gradient that continues from the hero's dark red into this red */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -inset-[10%]"
          style={{
            y: reduceMotion ? 0 : bgY,
            background: `linear-gradient(to bottom, ${COLORS.ink} 0%, ${COLORS.deep} 18%, ${COLORS.red} 55%, ${COLORS.redDark} 100%)`,
          }}
        />

        {/* 2. Warm glow behind the text */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: glowOpacity,
            background:
              "radial-gradient(ellipse 60% 45% at 50% 50%, rgba(255,110,60,0.9), transparent 70%)",
          }}
        />

        {/* 3. Edge vignette so no layer ends in a hard line */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 90% 80% at 50% 50%, transparent 55%, rgba(26,5,4,0.55) 100%)",
          }}
        />

        {/* 4. Film grain */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 mix-blend-overlay opacity-[0.07]"
          style={{ backgroundImage: GRAIN }}
        />

        {/* Content */}
        <figure className="relative z-10 mx-auto max-w-5xl text-center">
          <blockquote className="text-3xl font-bold leading-tight tracking-tighter sm:text-4xl md:text-5xl md:leading-[1.22]">
            <p className="text-balance">
              {words.map((word, i) => (
                <Word
                  key={i}
                  progress={scrollYProgress}
                  reduceMotion={reduceMotion}
                  range={[(i / words.length) * END, ((i + 1) / words.length) * END]}
                >
                  {word}
                </Word>
              ))}
            </p>
          </blockquote>

          <motion.figcaption
            className="mt-12 font-bold"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20% 0px" }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          >
            <div className="text-lg text-white/90">Team E-SAMMELAN</div>
            <div className="mt-1 text-white/60">E-SAMMELAN'26</div>
          </motion.figcaption>
        </figure>
      </div>
    </section>
  );
}