import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  wordPullUpVariants,
  type HeadingLevel,
} from "../animation/wordsPullUp";

export interface TextSegment {
  text: string;
  className?: string;
}

interface WordsPullUpMultiStyleProps {
  segments: TextSegment[];
  className?: string;
  headingLevel?: HeadingLevel;
  id?: string;
}

export function WordsPullUpMultiStyle({
  segments,
  className,
  headingLevel,
  id,
}: WordsPullUpMultiStyleProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();

  const words = segments.flatMap((segment) =>
    segment.text
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => ({ word, className: segment.className })),
  );
  const label = segments.map((segment) => segment.text).join(" ");
  const headingProps = headingLevel
    ? {
        role: "heading" as const,
        "aria-level": headingLevel,
        "aria-label": label,
      }
    : {};

  return (
    <div
      id={id}
      ref={ref}
      {...headingProps}
      className={`inline-flex flex-wrap justify-center ${className ?? ""}`}
    >
      {words.map((item, i) => (
        <span
          key={`${item.word}-${i}`}
          className="relative inline-flex mr-[0.25em]"
        >
          <span className="inline-flex overflow-hidden">
            <motion.span
              className={`inline-block ${item.className ?? ""}`}
              variants={wordPullUpVariants}
              initial={reduceMotion ? "visible" : "hidden"}
              animate={reduceMotion || inView ? "visible" : "hidden"}
              custom={i}
            >
              {item.word}
            </motion.span>
          </span>
        </span>
      ))}
    </div>
  );
}

export default WordsPullUpMultiStyle;
