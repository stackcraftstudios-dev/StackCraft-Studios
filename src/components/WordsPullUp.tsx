import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  wordPullUpVariants,
  type HeadingLevel,
} from "../animation/wordsPullUp";

interface WordsPullUpProps {
  text: string;
  className?: string;
  showAsterisk?: boolean;
  headingLevel?: HeadingLevel;
  id?: string;
}

export function WordsPullUp({
  text,
  className,
  showAsterisk,
  headingLevel,
  id,
}: WordsPullUpProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();
  const words = text.trim().split(/\s+/).filter(Boolean);
  const headingProps = headingLevel
    ? {
        role: "heading" as const,
        "aria-level": headingLevel,
        "aria-label": text,
      }
    : {};

  return (
    <div
      id={id}
      ref={ref}
      {...headingProps}
      className={`flex flex-wrap ${className ?? ""}`}
    >
      {words.map((word, i) => {
        const isLast = i === words.length - 1;
        return (
          <span key={`${word}-${i}`} className="relative inline-flex mr-[0.25em]">
            <span className="inline-flex overflow-hidden">
              <motion.span
                className="inline-block"
                variants={wordPullUpVariants}
                initial={reduceMotion ? "visible" : "hidden"}
                animate={reduceMotion || inView ? "visible" : "hidden"}
                custom={i}
              >
                {word}
              </motion.span>
            </span>
            {showAsterisk && isLast ? (
              <span
                aria-hidden="true"
                className="absolute top-[0.65em] -right-[0.3em] text-[0.31em]"
              >
                *
              </span>
            ) : null}
          </span>
        );
      })}
    </div>
  );
}

export default WordsPullUp;
