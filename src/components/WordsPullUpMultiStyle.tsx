import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";

export interface TextSegment {
  text: string;
  className?: string;
}

interface WordsPullUpMultiStyleProps {
  segments: TextSegment[];
  className?: string;
}

const wordVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      delay: i * 0.08,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export function WordsPullUpMultiStyle({
  segments,
  className,
}: WordsPullUpMultiStyleProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  const flat: { word: string; className?: string }[] = [];
  segments.forEach((seg) => {
    seg.text.split(" ").forEach((w) => {
      if (w.length > 0) flat.push({ word: w, className: seg.className });
    });
  });

  return (
    <div
      ref={ref}
      className={`inline-flex flex-wrap justify-center ${className ?? ""}`}
    >
      {flat.map((item, i) => (
        <span key={i} className="relative inline-flex mr-[0.25em]">
          <span className="inline-flex overflow-hidden">
            <motion.span
              className={`inline-block ${item.className ?? ""}`}
              variants={wordVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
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
