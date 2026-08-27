"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { ChevronLeftIcon, ChevronRightIcon, StarIcon } from "@/components/ui/icons";
import { testimonials } from "@/data/site";
import { EASE } from "@/lib/anim";
import { cn } from "@/lib/utils";

/* NOTE: The testimonials in src/data/site.ts are illustrative placeholders.
   Swap them for verified client reviews (Google / in-salon feedback) before launch. */
export default function Testimonials() {
  const [[index, direction], setIndex] = useState<[number, 1 | -1]>([0, 1]);

  const go = useCallback((dir: 1 | -1) => {
    setIndex(([i]) => [
      (i + dir + testimonials.length) % testimonials.length,
      dir,
    ]);
  }, []);

  // Gentle auto-advance
  useEffect(() => {
    const t = setInterval(() => go(1), 6500);
    return () => clearInterval(t);
  }, [go, index]);

  const current = testimonials[index];

  return (
    <section className="relative overflow-hidden bg-charcoal py-16 text-ivory sm:py-20 md:py-32">
      <span
        aria-hidden="true"
        className="text-outline-gold pointer-events-none absolute top-8 left-1/2 -translate-x-1/2 font-serif text-[100px] sm:text-[180px] italic select-none"
      >
        &ldquo;
      </span>

      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <SectionHeading
          dark
          eyebrow="Kind Words"
          title={
            <>
              Loved by the Women of{" "}
              <span className="text-gold-light italic">Bhopal</span>
            </>
          }
        />

        <Reveal delay={0.15} className="relative mt-14 min-h-[290px] sm:min-h-[250px]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.blockquote
              key={index}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -60 }}
              transition={{ duration: 0.55, ease: EASE }}
            >
              <div
                className="flex items-center justify-center gap-1.5 text-gold"
                aria-label={`${current.rating} out of 5 stars`}
              >
                {Array.from({ length: 5 }).map((_, s) => (
                  <StarIcon
                    key={s}
                    className={cn("size-4", s >= current.rating && "text-ivory/20")}
                  />
                ))}
              </div>
              <p className="mt-6 font-serif text-xl leading-relaxed text-ivory/90 italic md:text-2xl">
                &ldquo;{current.text}&rdquo;
              </p>
              <footer className="mt-7">
                <p className="text-sm font-medium tracking-[0.22em] text-ivory uppercase">
                  {current.name}
                </p>
                <p className="mt-1 text-xs tracking-[0.18em] text-gold-light/80 uppercase">
                  {current.service}
                </p>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </Reveal>

        {/* Controls */}
        <div className="mt-8 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
            className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-ivory/25 text-ivory/80 transition hover:border-gold hover:bg-gold hover:text-white"
          >
            <ChevronLeftIcon className="size-5" />
          </button>
          <div className="flex items-center gap-2.5">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => setIndex([i, i > index ? 1 : -1])}
                className={cn(
                  "h-1.5 cursor-pointer rounded-full transition-all duration-400",
                  i === index ? "w-7 bg-gold" : "w-1.5 bg-ivory/25 hover:bg-ivory/50"
                )}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next testimonial"
            className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-ivory/25 text-ivory/80 transition hover:border-gold hover:bg-gold hover:text-white"
          >
            <ChevronRightIcon className="size-5" />
          </button>
        </div>

        <p className="mt-10 text-[11px] tracking-[0.14em] text-ivory/35 italic">
          Illustrative reviews shown — to be replaced with the salon&rsquo;s
          verified client feedback.
        </p>
      </div>
    </section>
  );
}
