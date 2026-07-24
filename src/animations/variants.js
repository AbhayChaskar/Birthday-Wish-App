/**
 * Reusable Framer Motion animation variants.
 * Centralized so the entire app shares the same motion language.
 */

export const easeRomantic = [0.22, 1, 0.36, 1];

/* Fade in with slight upward motion + soft blur removal */
export const fadeInUp = {
  hidden: {
    opacity: 0,
    y: 30,
    filter: 'blur(8px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.9,
      ease: easeRomantic,
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    filter: 'blur(8px)',
    transition: {
      duration: 0.5,
      ease: easeRomantic,
    },
  },
};

/* Slower / more dramatic version for big headings */
export const fadeInUpSlow = {
  hidden: {
    opacity: 0,
    y: 50,
    filter: 'blur(12px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 1.4,
      ease: easeRomantic,
    },
  },
};

/* Scale + fade for buttons */
export const scaleFade = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: easeRomantic },
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    transition: { duration: 0.4, ease: easeRomantic },
  },
};

/* Page transition (crossfade + slide) */
export const pageTransition = {
  initial: { opacity: 0, x: 50, filter: 'blur(8px)' },
  animate: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: easeRomantic },
  },
  exit: {
    opacity: 0,
    x: -50,
    filter: 'blur(8px)',
    transition: { duration: 0.5, ease: easeRomantic },
  },
};

/* Staggered container */
export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

/* Shake animation for errors */
export const shake = {
  hidden: { x: 0, opacity: 0 },
  visible: {
    x: [0, -10, 10, -8, 8, -5, 5, 0],
    opacity: 1,
    transition: { duration: 0.5, ease: 'easeInOut' },
  },
};

/* Floating loop animation */
export const float = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      ease: 'easeInOut',
      repeat: Infinity,
    },
  },
};

/* Soft glow pulse */
export const glowPulse = {
  animate: {
    boxShadow: [
      '0 0 30px rgba(249, 213, 229, 0.4)',
      '0 0 60px rgba(249, 213, 229, 0.7)',
      '0 0 30px rgba(249, 213, 229, 0.4)',
    ],
    transition: {
      duration: 3,
      ease: 'easeInOut',
      repeat: Infinity,
    },
  },
};
