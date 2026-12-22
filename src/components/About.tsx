import WordsPullUpMultiStyle from "./WordsPullUpMultiStyle";
import AnimatedParagraph from "./about/AnimatedParagraph";
import { ABOUT_HEADING_SEGMENTS } from "./about/data";
import AmbientGlow from "./AmbientGlow";
import SectionReveal from "./SectionReveal";
import { CONTACT_EMAIL, CONTACT_HREF } from "../constants";

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-black px-4 sm:px-6 md:px-8 py-20 sm:py-28 md:py-36"
    >
      <AmbientGlow className="-left-24 top-1/3 h-72 w-72" delay={3} />

      <SectionReveal className="mx-auto max-w-6xl">
        <div className="bg-[#101010] rounded-3xl px-6 sm:px-10 md:px-16 py-16 sm:py-24 text-center">
          <p className="text-primary text-[10px] sm:text-xs mb-8 sm:mb-10">
            Our story
          </p>

          <WordsPullUpMultiStyle
            headingLevel={2}
            className="w-full text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl max-w-3xl mx-auto leading-[0.95] sm:leading-[0.9]"
            segments={ABOUT_HEADING_SEGMENTS}
          />

          <AnimatedParagraph />

          <a
            href={CONTACT_HREF}
            aria-label="Email StackCraft Studios"
            className="mt-6 inline-block break-all text-xs sm:text-sm text-primary/70 transition-colors duration-300 hover:text-primary hover:underline"
          >
            {CONTACT_EMAIL}
          </a>
        </div>
      </SectionReveal>
    </section>
  );
}

export default About;
