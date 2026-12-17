/**
 * Shared Framer Motion timing, spring, and viewport presets
 * to keep motion cohesive across all landing sections.
 */

export const EASE_EDITORIAL = [0.16, 1, 0.3, 1];
export const EASE_SMOOTH = [0.22, 1, 0.36, 1];

// Full-screen roll: the loader's exit and the hero's roll-up share this
// duration + ease so the entire viewport moves as one continuous sheet.
export const ROLL_DURATION = 1.6;
export const ROLL_EASE = [0.65, 0, 0.35, 1];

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
  // Extend the trigger region 40% of the viewport BELOW the fold: reveals
  // finish while the section is still rolling into view, so text never
  // appears "late".
  margin: "0px 0px 40% 0px",
};

export const fadeUpItem = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_EDITORIAL },
  },
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0,
    },
  },
};
