"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { CheckIcon, SparkleIcon } from "@/components/ui/icons";
import { aboutValues, site } from "@/data/site";
import { EASE } from "@/lib/anim";

export default function About() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="about" className="overflow-hidden bg-ivory py-16 sm:py-20 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        {/* Imagery */}
        <Reveal direction="right" className="relative mx-auto w-full max-w-[420px] sm:max-w-[520px]">
          {/* Offset gold frame */}
          <div
            aria-hidden="true"
            className="absolute -inset-4 translate-x-5 translate-y-5 rounded-t-[999px] rounded-b-3xl border border-gold/40"
          />
          <div className="relative overflow-hidden rounded-t-[999px] rounded-b-3xl">
            <img
              src="/images/about.jpg"
              alt="The warm, elegant interior of Nikky Bawa Ladies Salon with arched mirrors and gold accents"
              className="aspect-[4/5] w-full object-cover transition-transform duration-[1.6s] ease-out hover:scale-105"
              loading="lazy"
              decoding="async"
            />
          </div>

          {/* Rotating since-1982 badge */}
          <div className="absolute -right-3 -bottom-6 flex size-28 items-center justify-center rounded-full bg-charcoal shadow-[0_20px_50px_-20px_rgba(34,29,25,0.6)] sm:size-32 md:-right-8">
            <svg
              viewBox="0 0 100 100"
              className="animate-spin-slow absolute inset-0 size-full p-1.5"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="badge-circle"
                  d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                />
              </defs>
              <text className="fill-gold-light text-[9.5px] tracking-[2.5px] uppercase">
                <textPath href="#badge-circle">
                  Nikky Bawa • Since 1982 • Bhopal •
                </textPath>
              </text>
            </svg>
            <SparkleIcon className="size-6 text-gold" />
          </div>
        </Reveal>

        {/* Copy */}
        <div>
          <SectionHeading
            align="left"
            eyebrow="About the Salon"
            title={
              <>
                Beauty With <span className="text-gold-deep italic">Decades</span>{" "}
                of Experience
              </>
            }
          />

          <Reveal delay={0.15}>
            <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-espresso/80 md:text-base">
              <p>
                Since 1982, {site.name} has been part of Bhopal&rsquo;s story —
                a trusted space where generations of women have walked in for a
                haircut, a glow-up before a family function, or the most
                important look of their life on their wedding day.
              </p>
              <p>
                What has kept women coming back for over four decades is simple:
                honest advice, personalised service and craft that keeps evolving
                with modern beauty techniques — while never losing the warmth of
                a salon that knows its clients by name.
              </p>
            </div>
          </Reveal>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="overflow-hidden"
              >
                <div className="mt-5 space-y-5 border-l-2 border-gold/50 pl-5 text-[15px] leading-relaxed text-espresso/80 italic">
                  <p>
                    From the neighbourhood of Roshanpura, the salon has grown
                    with the women of Bhopal — adapting to new styles, new
                    techniques and new generations, while holding on to the same
                    promise it made in 1982: every woman who sits in our chair
                    leaves feeling like the best version of herself.
                  </p>
                  {/* PLACEHOLDER — add the salon's own founding story, founder
                      details and milestones here when supplied. */}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <Reveal delay={0.25}>
            <ul className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {aboutValues.map((value) => (
                <li key={value} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-deep">
                    <CheckIcon className="size-3" />
                  </span>
                  <span className="text-sm text-espresso/85">{value}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.35} className="mt-10 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              className="btn btn-ghost-dark"
            >
              {expanded ? "Close Our Story" : "Discover Our Story"}
            </button>
            <a href="#gallery" className="btn btn-gold-outline">
              View Our Work
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
