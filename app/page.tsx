"use client"
import Hero from "@/component/section/Hero";
import About from "@/component/section/About";
import Marquee from "@/component/ui/Marquee";
import Event from "@/component/section/Event";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
export default function Home() {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    amount: 0.35,
    margin: "0px",
  });
  return (
    <div className="bg-neutral-950">
      <motion.div className="bg-neutral-800 "
      ref={ref}
      animate={{ padding: isInView ? 12 : 0 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <Hero /> 
      </motion.div>
      <Marquee />
      <About />
      <Event />
    </div>
  )
}