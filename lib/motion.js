/**
 * Shared Framer Motion timing, spring, and viewport presets
 * to keep motion cohesive across all landing sections.
 */

export const EASE_EDITORIAL = [0.16, 1, 0.3, 1];
export const EASE_SMOOTH = [0.22, 1, 0.36, 1];

export const SPRING_GENTLE = {
  type: "spring",
  stiffness: 60,
  damping: 20,
};

export const SPRING_CARD = {
  type: "spring",
  stiffness: 150,
  damping: 25,
  mass: 1.1,
};

export const VIEWPORT_ONCE = {
  once: true,
  margin: "-80px",
};

export const fadeUpItem = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: EASE_EDITORIAL },
  },
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1,
    },
  },
};
