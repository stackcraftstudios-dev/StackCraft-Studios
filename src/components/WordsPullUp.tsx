import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  wordPullUpVariants,
  type HeadingLevel,
} from "../animation/wordsPullUp";

interface WordsPullUpProps {
  text: string;
  className?: string;
  showAsterisk?: boolean;
  headingLevel?: HeadingLevel;
}

export function WordsPullUp({
  text,
  className,
  showAsterisk,
  headingLevel,
}: WordsPullUpProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const words = text.trim().split(/\s+/).filter(Boolean);
  const headingProps = headingLevel
    ? {
        role: "heading" as const,
        "aria-level": headingLevel,
        "aria-label": text,
      }
    : {};

  return (
    <div ref={ref} {...headingProps} className={`flex flex-wrap ${className ?? ""}`}>
      {words.map((word, i) => {
        const isLast = i === words.length - 1;
        return (
          <span key={`${word}-${i}`} className="relative inline-flex mr-[0.25em]">
            <span className="inline-flex overflow-hidden">
              <motion.span
                className="inline-block"
                variants={wordPullUpVariants}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                custom={i}
              >
                {word}
              </motion.span>
            </span>
            {showAsterisk && isLast && word.endsWith("a") ? (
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
