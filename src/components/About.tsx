import WordsPullUpMultiStyle from "./WordsPullUpMultiStyle";
import AnimatedParagraph from "./about/AnimatedParagraph";
import StoryAccent from "./about/StoryAccent";
import StoryPrinciples from "./about/StoryPrinciples";
import TeamPortraits from "./about/TeamPortraits";
import {
  ABOUT_HEADING_SEGMENTS,
  ABOUT_SECONDARY_TEXT,
} from "./about/data";
import AmbientGlow from "./AmbientGlow";
import SectionReveal from "./SectionReveal";
import { CONTACT_EMAIL, CONTACT_HREF } from "../constants";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative overflow-hidden bg-black px-4 py-20 sm:px-6 sm:py-28 md:px-8 md:py-36"
    >
      <AmbientGlow className="-left-24 top-1/3 h-72 w-72" delay={3} />

      <SectionReveal className="mx-auto max-w-6xl">
        <div className="relative rounded-3xl bg-[#101010] px-6 py-16 text-center sm:px-10 sm:py-24 md:px-16">
          <StoryAccent />

          <p className="mb-8 text-[10px] uppercase tracking-[0.24em] text-primary/80 sm:mb-10 sm:text-xs">
            Our story
          </p>

          <WordsPullUpMultiStyle
            id="about-title"
            headingLevel={2}
            className="mx-auto w-full max-w-4xl text-3xl leading-[0.95] sm:text-4xl sm:leading-[0.9] md:text-5xl lg:text-6xl xl:text-7xl"
            segments={ABOUT_HEADING_SEGMENTS}
          />

          <AnimatedParagraph />

          <p className="mx-auto mt-5 max-w-2xl text-xs leading-relaxed text-primary/80 sm:text-sm md:text-base">
            {ABOUT_SECONDARY_TEXT}
          </p>

          <TeamPortraits />

          <StoryPrinciples />

          <a
            href={CONTACT_HREF}
            aria-label="Email StackCraft Studios"
            className="mt-6 inline-flex min-h-11 items-center break-all text-xs text-primary/80 transition-colors duration-300 hover:text-primary hover:underline sm:text-sm"
          >
            {CONTACT_EMAIL}
          </a>
        </div>
      </SectionReveal>
    </section>
  );
}

export default About;
