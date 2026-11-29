import type { ReactNode } from "react";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";

const text =
  "“E-Sammelan'26 brings together exciting events and inspiring speaker sessions on one stage. Compete, learn from people who've been there, meet new faces and take home ideas that stay with you long after the day ends.”";

type WordProps = {
  children: ReactNode;
  progress: MotionValue<number>;
  range: [number, number];
};

function Word({ children, progress, range }: WordProps) {
  const opacity = useTransform(progress, range, [0.15, 0.8]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

export default function Afterabout() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const words = text.split(" ");
// bg-[#0a0908]
  return (
    <section ref={ref} className="relative h-[120vh] sm:h-[150vh] ">
      <div className="sticky top-0 flex h-screen rounded-t-2xl items-center bg-[#93120B] justify-center px-6">
        <figure className="mx-auto max-w-5xl text-center">
          <blockquote className="text-3xl leading-tight tracking-tighter text-[#F3A27F] font-bold sm:text-4xl md:text-5xl md:leading-[1.22]">
            <p className="text-balance">
              {words.map((word, i) => (
                <Word
                  key={i}
                  progress={scrollYProgress}
                  range={[i / words.length, (i + 1) / words.length]}
                >
                  {word}
                </Word>
              ))}
            </p>
          </blockquote>
          <figcaption className="mt-12 font-bold">
            <div className="text-lg text-neutral-900">Team E-SAMMELAN</div>
            <div className="mt-1 text-neutral-950">E-SAMMELAN'26</div>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}