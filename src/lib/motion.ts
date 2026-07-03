import type { Variants } from "framer-motion";

export const viewport = { once: true, amount: 0.22 };

export const fadeUp: Variants = {
  hidden: { opacity: 0.96, y: 34 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0.96 },
  visible: {
    opacity: 1,
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
  },
};

export const staggerGroup: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
};

export const slideFromLeft: Variants = {
  hidden: { opacity: 0.96, x: -54 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.78, ease: [0.22, 1, 0.36, 1] },
  },
};

export const slideFromRight: Variants = {
  hidden: { opacity: 0.96, x: 54 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.78, ease: [0.22, 1, 0.36, 1] },
  },
};
