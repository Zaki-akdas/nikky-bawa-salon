"use client";

import { useRef } from "react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@/components/ui/icons";
import { signatureServices, waLink } from "@/data/site";

/** Horizontal, scroll-snapped editorial row of flagship services. */
export default function Signature() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("article");
    const step = card ? card.clientWidth + 24 : track.clientWidth * 0.8;
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section className="overflow-hidden bg-charcoal py-16 text-ivory sm:py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            align="left"
            dark
            eyebrow="Signature Services"
            title={
              <>
                The Experiences We Are{" "}
                <span className="text-gold-light italic">Known For</span>
              </>
            }
          />
          <Reveal delay={0.2} className="hidden gap-3 md:flex">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label="Previous"
              className="flex size-12 items-center justify-center rounded-full border border-ivory/25 text-ivory/80 transition hover:border-gold hover:bg-gold hover:text-white"
            >
              <ChevronLeftIcon className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label="Next"
              className="flex size-12 items-center justify-center rounded-full border border-ivory/25 text-ivory/80 transition hover:border-gold hover:bg-gold hover:text-white"
            >
              <ChevronRightIcon className="size-5" />
            </button>
          </Reveal>
        </div>
      </div>

      <Reveal delay={0.15}>
        <div
          ref={trackRef}
          className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-2 sm:px-8 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
        >
          {signatureServices.map((service) => (
            <article
              key={service.index}
              className="group relative aspect-[3/4] w-[70vw] shrink-0 snap-start overflow-hidden rounded-xl sm:w-[380px] sm:rounded-2xl lg:w-[420px]"
            >
              <img
                src={service.image}
                alt={service.alt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-108"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/25 to-charcoal/10 transition-opacity duration-500" />

              <div className="absolute inset-x-0 bottom-0 p-7">
                <p className="font-serif text-sm text-gold-light italic">
                  {service.index}
                </p>
                <h3 className="mt-2 font-serif text-3xl text-ivory">
                  {service.name}
                </h3>
                <p className="mt-2 max-w-[90%] text-sm leading-relaxed text-ivory/65">
                  {service.description}
                </p>
                <a
                  href={waLink(
                    `Hello Nikky Bawa Ladies Salon! I'd like to know more about your ${service.name}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.24em] text-gold-light uppercase opacity-90 transition hover:text-white"
                >
                  Enquire
                  <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </a>
              </div>
            </article>
          ))}

          {/* End card */}
          <a
            href="#services"
            className="group relative flex aspect-[3/4] w-[60vw] shrink-0 snap-start flex-col items-center justify-center gap-5 rounded-2xl border border-ivory/15 text-center transition hover:border-gold/50 sm:w-[280px]"
          >
            <span className="font-serif text-xl text-ivory/80 italic">
              Explore all
              <br />
              services
            </span>
            <span className="flex size-14 items-center justify-center rounded-full border border-gold/50 text-gold-light transition group-hover:bg-gold group-hover:text-white">
              <ArrowRightIcon className="size-5" />
            </span>
          </a>
        </div>
      </Reveal>
    </section>
  );
}
