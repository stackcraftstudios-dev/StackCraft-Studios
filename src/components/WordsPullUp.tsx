import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";

interface WordsPullUpProps {
  text: string;
  className?: string;
  showAsterisk?: boolean;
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

export function WordsPullUp({
  text,
  className,
  showAsterisk,
}: WordsPullUpProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const words = text.split(" ");

  return (
    <div ref={ref} className={`flex flex-wrap ${className ?? ""}`}>
      {words.map((word, i) => {
        const isLast = i === words.length - 1;
        return (
          <span key={i} className="relative inline-flex mr-[0.25em]">
            <span className="inline-flex overflow-hidden">
              <motion.span
                className="inline-block"
                variants={wordVariants}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                custom={i}
              >
                {word}
              </motion.span>
            </span>
            {showAsterisk && isLast ? (
              <span className="absolute top-[0.65em] -right-[0.3em] text-[0.31em]">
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
