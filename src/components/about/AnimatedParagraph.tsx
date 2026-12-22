import { useRef } from "react";
import { useScroll } from "framer-motion";
import AnimatedLetter from "../AnimatedLetter";
import { ABOUT_BODY_TEXT } from "./data";

const totalChars = ABOUT_BODY_TEXT.replace(/\s/g, "").length;

const animatedWords = (() => {
  let charIndex = 0;
  const words = ABOUT_BODY_TEXT.split(" ");

  return words.map((word, wordIndex) => {
    const letters = Array.from(word).map((char) => {
      const index = charIndex++;
      const progress = index / totalChars;

      return {
        char,
        key: index,
        range: [progress - 0.1, progress + 0.05] as [number, number],
      };
    });

    return {
      key: wordIndex,
      letters,
      isLast: wordIndex === words.length - 1,
    };
  });
})();

export function AnimatedParagraph() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.2"],
  });

  return (
    <p
      ref={ref}
      className="text-[#DEDBC8] text-xs sm:text-sm md:text-base max-w-2xl mx-auto mt-10 sm:mt-12 text-center leading-relaxed"
    >
      <span className="sr-only">{ABOUT_BODY_TEXT}</span>
      <span aria-hidden="true">
        {animatedWords.map(({ key, letters, isLast }) => (
          <span key={key} className="inline-block whitespace-nowrap">
            {letters.map(({ char, key: letterKey, range }) => (
              <AnimatedLetter
                key={letterKey}
                char={char}
                progress={scrollYProgress}
                range={range}
              />
            ))}
            {!isLast ? " " : null}
          </span>
        ))}
      </span>
    </p>
  );
}

export default AnimatedParagraph;
