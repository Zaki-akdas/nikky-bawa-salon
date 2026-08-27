"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/data/site";
import { cn } from "@/lib/utils";
import { EASE } from "@/lib/anim";
import { CloseIcon, InstagramIcon, PhoneIcon } from "@/components/ui/icons";

/**
 * Fixed header: announcement bar + navigation.
 * Transparent over the hero, turns solid ivory on scroll.
 */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const light = !scrolled || open; // light text on dark/transparent backgrounds

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Announcement bar — collapses away on scroll */}
      <div
        className={cn(
          "overflow-hidden bg-charcoal transition-all duration-500",
          scrolled ? "max-h-0 opacity-0" : "max-h-10 opacity-100"
        )}
      >
        <p className="py-2.5 text-center text-[8px] font-medium tracking-[0.18em] text-gold-light/90 uppercase sm:text-[11px] sm:tracking-[0.32em]">
          <span className="shimmer-text font-semibold">
            Beauty • Hair • Makeup • Bridal
          </span>
          <span className="mx-2 text-ivory/30 sm:mx-3">|</span>
          <span className="text-ivory/70">Since 1982</span>
        </p>
      </div>

      {/* Navigation */}
      <nav
        aria-label="Primary"
        className={cn(
          "transition-all duration-500",
          scrolled && !open
            ? "border-b border-charcoal/10 bg-ivory/90 shadow-[0_18px_50px_-30px_rgba(34,29,25,0.4)] backdrop-blur-xl"
            : "bg-transparent"
        )}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
          {/* Logo */}
          <a
            href="#home"
            className="group leading-none"
            aria-label="Nikky Bawa Ladies Salon — home"
          >
            <span
              className={cn(
                "block font-serif text-xl tracking-[0.14em] transition-colors duration-500 md:text-[22px]",
                light ? "text-ivory" : "text-charcoal"
              )}
            >
              NIKKY&nbsp;BAWA
            </span>
            <span className="mt-1.5 block text-[9px] font-medium tracking-[0.5em] text-gold uppercase">
              Ladies Salon
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-7 lg:flex xl:gap-9">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={cn(
                    "group relative py-2 text-[12px] font-medium tracking-[0.2em] uppercase transition-colors duration-300",
                    light
                      ? "text-ivory/80 hover:text-ivory"
                      : "text-charcoal/70 hover:text-charcoal"
                  )}
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 h-px w-0 bg-gold transition-all duration-400 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            {/* Book CTA */}
            <a
              href="#appointment"
              className="btn btn-gold btn-sm hidden sm:inline-flex"
            >
              Book Appointment
            </a>

            {/* Hamburger */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className={cn(
                "flex size-11 items-center justify-center rounded-full border transition-colors duration-300 lg:hidden",
                light
                  ? "border-ivory/30 text-ivory hover:bg-ivory/10"
                  : "border-charcoal/20 text-charcoal hover:bg-charcoal/5"
              )}
            >
              {open ? (
                <CloseIcon className="size-5" />
              ) : (
                <span className="flex w-5 flex-col gap-[5px]">
                  <span className="h-px w-full bg-current" />
                  <span className="h-px w-3/4 bg-current" />
                  <span className="h-px w-full bg-current" />
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="fixed inset-0 -z-10 flex flex-col justify-between bg-charcoal px-6 pt-32 pb-10 sm:px-8 sm:pt-36 sm:pb-12 lg:hidden"
          >
            <nav aria-label="Mobile">
              <ul className="space-y-1">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + i * 0.06, duration: 0.6, ease: EASE }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-baseline gap-4 border-b border-ivory/10 py-3 sm:py-4"
                    >
                      <span className="font-serif text-xs text-gold italic">
                        0{i + 1}
                      </span>
                      <span className="font-serif text-2xl sm:text-3xl text-ivory transition-colors group-hover:text-gold-light">
                        {link.label}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.6, ease: EASE }}
              className="space-y-4"
            >
              <a
                href="#appointment"
                onClick={() => setOpen(false)}
                className="btn btn-gold w-full"
              >
                Book Appointment
              </a>
              <div className="flex items-center justify-center gap-6 text-ivory/60">
                <a
                  href={site.phoneHref}
                  aria-label="Call the salon"
                  className="flex items-center gap-2 text-sm tracking-wide hover:text-gold-light"
                >
                  <PhoneIcon className="size-4" /> {site.phoneDisplay}
                </a>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="hover:text-gold-light"
                >
                  <InstagramIcon className="size-5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
