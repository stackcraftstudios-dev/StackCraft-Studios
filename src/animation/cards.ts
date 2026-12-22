import type { Variants } from "framer-motion";

export const CARD_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const cardEntranceVariants: Variants = {
  hidden: { y: 20, opacity: 1, scale: 0.95 },
  visible: (index: number) => ({
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      delay: index * 0.15,
      ease: CARD_EASE,
    },
  }),
};
