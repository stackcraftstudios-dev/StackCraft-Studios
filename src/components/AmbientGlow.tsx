import { motion, useReducedMotion } from "framer-motion";

interface AmbientGlowProps {
  className?: string;
  delay?: number;
}

export function AmbientGlow({ className, delay = 0 }: AmbientGlowProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      initial={false}
      className={`pointer-events-none absolute rounded-full bg-primary/10 blur-3xl ${className ?? ""}`}
      animate={
        reduceMotion
          ? undefined
          : {
              x: [0, 24, 0],
              y: [0, -18, 0],
              opacity: [0.2, 0.35, 0.2],
            }
      }
      transition={{
        duration: 14,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

export default AmbientGlow;
