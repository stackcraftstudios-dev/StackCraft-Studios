import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";

export function ScrollProgress() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const springProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-primary/80 mix-blend-difference"
      style={{ scaleX: reduceMotion ? scrollYProgress : springProgress }}
    />
  );
}

export default ScrollProgress;
