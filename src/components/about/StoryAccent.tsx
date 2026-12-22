import { motion, useReducedMotion } from "framer-motion";

export function StoryAccent() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.span
      aria-hidden="true"
      initial={reduceMotion ? false : { opacity: 0, rotate: -30, scale: 0.7 }}
      whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-none absolute right-6 top-6 font-serif text-6xl italic text-primary/30 sm:right-10 sm:top-8 sm:text-7xl"
    >
      *
    </motion.span>
  );
}

export default StoryAccent;
