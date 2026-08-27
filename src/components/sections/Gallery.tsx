"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  ExpandIcon,
} from "@/components/ui/icons";
import {
  galleryCategories,
  galleryItems,
  type GalleryCategory,
  type GalleryItem,
} from "@/data/site";
import { EASE } from "@/lib/anim";
import { cn } from "@/lib/utils";

const aspectClass: Record<GalleryItem["aspect"], string> = {
  portrait: "aspect-[3/4]",
  square: "aspect-square",
  landscape: "aspect-[4/3]",
};

export default function Gallery() {
  const [active, setActive] = useState<GalleryCategory>("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered: GalleryItem[] =
    active === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === active);

  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setLightbox((i) =>
        i === null ? i : (i + dir + filtered.length) % filtered.length
      ),
    [filtered.length]
  );

  // Keyboard navigation + scroll lock while the lightbox is open
  useEffect(() => {
    if (lightbox === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox === null, close, step]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section id="gallery" className="bg-ivory py-16 sm:py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our Work"
          title={
            <>
              A Glimpse of Our{" "}
              <span className="text-gold-deep italic">Craft</span>
            </>
          }
          description="Real salon moments — brides, transformations and everyday glow-ups from our chairs at Roshanpura."
        />

        {/* Filter tabs */}
        <Reveal delay={0.15}>
          <div
            role="tablist"
            aria-label="Filter gallery"
            className="mt-12 flex flex-wrap justify-center gap-2.5"
          >
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={active === cat}
                onClick={() => setActive(cat)}
                className={cn(
                  "cursor-pointer rounded-full border px-5 py-3 text-[11px] font-medium tracking-[0.2em] uppercase transition-all duration-300 sm:py-2.5",
                  active === cat
                    ? "border-charcoal bg-charcoal text-ivory shadow-[0_10px_25px_-12px_rgba(34,29,25,0.5)]"
                    : "border-charcoal/15 text-taupe hover:border-gold hover:text-gold-deep"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Masonry grid */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mt-12 columns-1 gap-4 sm:columns-2 sm:gap-5 md:columns-3"
        >
          {filtered.map((item, i) => (
            <button
              key={item.src + i}
              type="button"
              onClick={() => setLightbox(i)}
              aria-label={`Open image: ${item.alt}`}
              className="group mb-5 block w-full cursor-pointer break-inside-avoid overflow-hidden rounded-xl text-left"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className={cn(
                    aspectClass[item.aspect],
                    "w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-107"
                  )}
                />
                <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-charcoal/80 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="text-[10px] font-medium tracking-[0.28em] text-ivory uppercase">
                    {item.category}
                  </span>
                  <span className="flex size-8 items-center justify-center rounded-full bg-ivory/15 text-ivory backdrop-blur-sm">
                    <ExpandIcon className="size-3.5" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && filtered[lightbox] && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-charcoal/95 p-4 backdrop-blur-sm sm:p-10"
            onClick={close}
          >
            {/* Close */}
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute top-5 right-5 z-10 flex size-11 cursor-pointer items-center justify-center rounded-full border border-ivory/25 text-ivory transition hover:bg-ivory/10"
            >
              <CloseIcon className="size-5" />
            </button>

            {/* Prev / Next — sides on desktop, thumb row on mobile */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-10 hidden size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-ivory/25 text-ivory transition hover:bg-ivory/10 sm:left-6 sm:flex"
            >
              <ChevronLeftIcon className="size-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-10 hidden size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-ivory/25 text-ivory transition hover:bg-ivory/10 sm:right-6 sm:flex"
            >
              <ChevronRightIcon className="size-5" />
            </button>

            {/* Image */}
            <motion.figure
              key={filtered[lightbox].src}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="flex max-h-full w-full max-w-3xl flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={filtered[lightbox].src}
                alt={filtered[lightbox].alt}
                className="max-h-[58vh] w-auto max-w-full self-center rounded-xl object-contain shadow-2xl sm:max-h-[74vh]"
              />
              <figcaption className="mt-3 flex items-center justify-between gap-4 sm:mt-4">
                <span className="text-sm text-ivory/70">
                  {filtered[lightbox].category}
                </span>
                <span className="font-serif text-sm text-gold-light italic">
                  {lightbox + 1} / {filtered.length}
                </span>
              </figcaption>
              <div className="mt-3 flex items-center justify-center gap-5 sm:hidden">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous image"
                  className="flex size-12 items-center justify-center rounded-full border border-ivory/25 text-ivory active:bg-ivory/10"
                >
                  <ChevronLeftIcon className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next image"
                  className="flex size-12 items-center justify-center rounded-full border border-ivory/25 text-ivory active:bg-ivory/10"
                >
                  <ChevronRightIcon className="size-5" />
                </button>
              </div>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
