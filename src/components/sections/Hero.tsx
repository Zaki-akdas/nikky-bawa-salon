"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { EASE } from "@/lib/anim";
import { SparkleIcon } from "@/components/ui/icons";

/* Subtle floating light particles — positions are fixed to keep SSR stable */
const PARTICLES = [
  { left: "12%", top: "30%", size: 5, delay: "0s", duration: "9s", opacity: 0.5 },
  { left: "22%", top: "64%", size: 4, delay: "1.4s", duration: "11s", opacity: 0.4 },
  { left: "38%", top: "22%", size: 3, delay: "2.2s", duration: "8s", opacity: 0.45 },
  { left: "55%", top: "70%", size: 5, delay: "0.8s", duration: "10s", opacity: 0.35 },
  { left: "68%", top: "36%", size: 4, delay: "3s", duration: "12s", opacity: 0.4 },
  { left: "82%", top: "58%", size: 6, delay: "1.9s", duration: "9s", opacity: 0.3 },
  { left: "90%", top: "26%", size: 3, delay: "2.6s", duration: "10s", opacity: 0.45 },
  { left: "46%", top: "82%", size: 3, delay: "3.6s", duration: "11s", opacity: 0.35 },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "38%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      ref={ref}
      id="home"
      className="relative flex h-svh min-h-[640px] items-center overflow-hidden bg-charcoal"
      aria-label="Welcome to Nikky Bawa Ladies Salon"
    >
      {/* Background image — slow settle + scroll parallax */}
      <motion.div style={reduce ? undefined : { y: bgY }} className="absolute inset-0">
        <motion.img
          src="/images/hero.jpg"
          alt="An elegant woman seated in the warm, gold-lit interiors of Nikky Bawa Ladies Salon"
          className="h-[115%] w-full object-cover object-[72%_center] sm:object-[75%_center]"
          initial={reduce ? undefined : { scale: 1.16 }}
          animate={reduce ? undefined : { scale: 1.04 }}
          transition={{ duration: 7, ease: EASE }}
        />
      </motion.div>

      {/* Legibility gradients */}
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/35 to-charcoal/10" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-charcoal/70 to-transparent" />

      {/* Floating particles (extremely subtle) */}
      <div className="absolute inset-0" aria-hidden="true">
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className="particle"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              opacity: p.opacity,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <motion.div
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-24 sm:px-8"
      >
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.8, ease: EASE }}
            className="inline-flex items-center gap-2.5 rounded-full border border-gold/40 bg-white/5 px-4 py-2 text-[10px] font-medium tracking-[0.3em] text-gold-light uppercase backdrop-blur-sm sm:text-[11px]"
          >
            <SparkleIcon className="size-3.5 text-gold" />
            Serving Bhopal Since 1982
          </motion.p>

          <h1 className="mt-7 font-serif text-[clamp(2.2rem,13.5vw,5.4rem)] leading-[1.04] text-ivory sm:text-7xl lg:text-[86px]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={{ y: "112%" }}
                animate={{ y: "0%" }}
                transition={{ delay: 0.4, duration: 1.1, ease: EASE }}
              >
                Your Beauty,
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                className="block font-serif italic"
                initial={{ y: "112%" }}
                animate={{ y: "0%" }}
                transition={{ delay: 0.55, duration: 1.1, ease: EASE }}
              >
                <span className="shimmer-text pr-2">Perfected.</span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.9, ease: EASE }}
            className="mt-6 max-w-xl text-sm leading-relaxed font-light text-ivory/75 sm:text-[15px] md:text-lg"
          >
            Where timeless beauty meets modern salon artistry. Experience premium
            hair, beauty and bridal services at Nikky Bawa Ladies Salon, Bhopal.
          </motion.p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <motion.a
              href="#appointment"
              className="btn btn-gold"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.8, ease: EASE }}
            >
              Book an Appointment
            </motion.a>
            <motion.a
              href="#services"
              className="btn btn-ghost-light"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.25, duration: 0.8, ease: EASE }}
            >
              Explore Services
            </motion.a>
          </div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-24 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
      >
        <span className="text-[10px] tracking-[0.4em] text-ivory/50 uppercase">
          Scroll
        </span>
        <span className="relative h-12 w-px overflow-hidden bg-ivory/20">
          <motion.span
            className="absolute top-0 left-0 h-5 w-px bg-gold"
            animate={{ y: [-20, 48] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
    </section>
  );
}
