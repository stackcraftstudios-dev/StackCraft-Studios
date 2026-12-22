import { useRef } from "react";
import { useScroll } from "framer-motion";
import WordsPullUpMultiStyle, {
  type TextSegment,
} from "./WordsPullUpMultiStyle";
import AnimatedLetter from "./AnimatedLetter";

const HEADING_SEGMENTS: TextSegment[] = [
  { text: "I am Marcus Chen,", className: "font-normal" },
  { text: "a self-taught director.", className: "font-serif italic" },
  {
    text: "I have skills in color grading, visual effects, and narrative design.",
    className: "font-normal",
  },
];

const BODY_TEXT =
  "Over the last seven years, I have worked with Parallax, a Berlin-based production house that crafts cinema, series, and Noir Studio in Paris. Together, we have created work that has earned international acclaim at several major festivals.";

function AnimatedParagraph() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.2"],
  });

  const totalChars = BODY_TEXT.replace(/\s/g, "").length;
  const words = BODY_TEXT.split(" ");
  let charIndex = 0;

  return (
    <p
      ref={ref}
      className="text-[#DEDBC8] text-xs sm:text-sm md:text-base max-w-2xl mx-auto mt-10 sm:mt-12 text-center leading-relaxed"
    >
      {words.map((word, wi) => {
        const letters = word.split("").map((ch) => {
          const idx = charIndex++;
          const progress = idx / totalChars;
          return (
            <AnimatedLetter
              key={idx}
              char={ch}
              progress={scrollYProgress}
              range={[progress - 0.1, progress + 0.05]}
            />
          );
        });

        return (
          <span key={wi} className="inline-block whitespace-nowrap">
            {letters}
            {wi < words.length - 1 ? " " : null}
          </span>
        );
      })}
    </p>
  );
}

export function About() {
  return (
    <section className="bg-black px-4 sm:px-6 md:px-8 py-20 sm:py-28 md:py-36">
      <div className="bg-[#101010] rounded-3xl mx-auto max-w-6xl px-6 sm:px-10 md:px-16 py-16 sm:py-24 text-center">
        <p className="text-primary text-[10px] sm:text-xs mb-8 sm:mb-10">
          Visual arts
        </p>

        <WordsPullUpMultiStyle
          className="w-full text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl max-w-3xl mx-auto leading-[0.95] sm:leading-[0.9]"
          segments={HEADING_SEGMENTS}
        />

        <AnimatedParagraph />
      </div>
    </section>
  );
}

export default About;
