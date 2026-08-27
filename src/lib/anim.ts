import type { Transition } from "framer-motion";

/** Signature easing used across the site — slow, expensive-feeling ease-out. */
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export const viewportOnce = { once: true, margin: "-80px" } as const;

export const defaultTransition: Transition = {
  duration: 0.9,
  ease: EASE,
};
