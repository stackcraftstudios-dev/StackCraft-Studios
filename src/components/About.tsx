import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import WordsPullUpMultiStyle from "./WordsPullUpMultiStyle";
import TeamPortraits from "./about/TeamPortraits";
import {
  ABOUT_BODY_TEXT,
  ABOUT_HEADING_SEGMENTS,
  ABOUT_SECONDARY_TEXT,
} from "./about/data";
import SectionReveal from "./SectionReveal";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative overflow-hidden bg-black px-4 py-24 text-white sm:px-6 sm:py-28 md:px-8 md:py-32"
    >
      <div
        aria-hidden="true"
        className="bg-noise pointer-events-none absolute inset-0 opacity-[0.08]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 top-12 select-none font-serif text-[12rem] italic leading-none text-white/5 sm:text-[18rem]"
      >
        02
      </div>
      <SectionReveal className="relative z-10 mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-center gap-4 text-[10px] uppercase tracking-[0.24em] text-white/60">
              <p>Our story</p>
              <span aria-hidden="true" className="h-px w-10 bg-white/30" />
              <span>01 / 02</span>
            </div>
            <WordsPullUpMultiStyle
              id="about-title"
              headingLevel={2}
              className="max-w-4xl text-4xl leading-[0.95] tracking-[-0.04em] text-white sm:text-5xl md:text-6xl lg:text-7xl"
              segments={ABOUT_HEADING_SEGMENTS}
            />
          </div>
          <div className="max-w-xl lg:col-span-5 lg:pt-14">
            <p className="text-sm leading-relaxed text-white/70 sm:text-base">
              {ABOUT_BODY_TEXT}
            </p>
            <p className="mt-5 text-sm leading-relaxed text-white/60 sm:text-base">
              {ABOUT_SECONDARY_TEXT}
            </p>
            <Link
              to="/about"
              className="group mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
            >
              Meet the co-founders
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:-translate-y-0"
              />
            </Link>
          </div>
        </div>
        <TeamPortraits />
      </SectionReveal>
    </section>
  );
}

export default About;
