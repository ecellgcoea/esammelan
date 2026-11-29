"use client"
import Hero from "@/component/section/Hero";
import About from "@/component/section/About";
import Marquee from "@/component/ui/Marquee";
import Event from "@/component/section/Event";
import Speaker from "@/component/section/Speaker"
import Gallery from "@/component/section/Gallery";
import Contact from "@/component/section/Contact";
import Footer from "@/component/section/Footer";
import Afterabout from "@/component/section/Afterabout";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
export default function Home() {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    amount: 0.75,
    margin: "0px",
  });
  return (
    <div className="bg-neutral-950">
      <motion.div className="bg-neutral-800 "
      ref={ref}
      animate={{ padding: isInView ? 12 : 0 }}
      transition={{ duration: 0.2, ease: "easeInOut" }}
      >
        <Hero /> 
      </motion.div>
      <Marquee />
      <About />
      <Afterabout/>
      <Event />
      <Gallery />
      <Speaker />
      <Contact />
      <Footer />
    </div>
  )
}