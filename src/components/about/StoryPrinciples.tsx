import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { STORY_PRINCIPLES } from "./data";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
};

export function StoryPrinciples() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial={reduceMotion ? "visible" : "hidden"}
      animate={reduceMotion || inView ? "visible" : "hidden"}
      className="mx-auto mt-10 grid max-w-4xl gap-3 text-left sm:grid-cols-3"
    >
      {STORY_PRINCIPLES.map((principle) => (
        <motion.article
          key={principle.number}
          variants={itemVariants}
          className="rounded-2xl border border-primary/10 bg-black/40 p-5"
        >
          <span className="text-xs text-primary/80">{principle.number}</span>
          <h3 className="mt-5 text-base font-medium text-primary">
            {principle.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-primary/80">
            {principle.description}
          </p>
        </motion.article>
      ))}
    </motion.div>
  );
}

export default StoryPrinciples;
