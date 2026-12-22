import type { Variants } from "framer-motion";

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

export const WORD_PULL_UP_EASE: [number, number, number, number] = [
  0.16, 1, 0.3, 1,
];

export const wordPullUpVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: (index: number) => ({
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      delay: index * 0.08,
      ease: WORD_PULL_UP_EASE,
    },
  }),
};
