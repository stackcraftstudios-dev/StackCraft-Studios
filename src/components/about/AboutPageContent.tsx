import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import SectionReveal from "../SectionReveal";
import TeamPortraitPreview from "./TeamPortraitPreview";
import {
  ABOUT_BODY_TEXT,
  ABOUT_SECONDARY_TEXT,
  FOUNDER_STORY,
  STORY_PRINCIPLES,
  TEAM_MEMBERS,
} from "./data";
import { STUDIO_TEAM_SIZE } from "../../constants";

export function AboutPageContent() {
  return (
    <>
      <section
        aria-labelledby="studio-story-title"
        className="bg-black px-4 py-20 sm:px-6 sm:py-28 md:px-8"
      >
        <SectionReveal className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.24em] text-white/80">
              The studio
            </p>
            <h2
              id="studio-story-title"
              className="mt-5 max-w-3xl text-3xl font-medium leading-[1.05] text-white sm:text-4xl md:text-5xl"
            >
              Two co-founders.{" "}
              <span className="font-serif italic">A team with momentum.</span>
            </h2>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              {ABOUT_BODY_TEXT}
            </p>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
              {ABOUT_SECONDARY_TEXT}
            </p>
            <Link
              to="/approach"
              className="group mt-8 inline-flex min-h-11 items-center gap-2 text-sm text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
            >
              See how we work
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:-translate-y-0"
              />
            </Link>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-white p-6 text-black sm:p-8">
              <p className="text-xs uppercase tracking-[0.24em] text-black/60">
                The short version
              </p>
              <p className="mt-8 text-7xl font-medium leading-none tracking-[-0.06em]">
                {STUDIO_TEAM_SIZE}
              </p>
              <p className="mt-3 text-sm font-medium">people behind the work</p>
              <div className="mt-8 border-t border-black/20 pt-5">
                <p className="text-lg font-medium">Aakif + Hamza</p>
                <p className="mt-2 text-sm leading-relaxed text-black/70">
                  Co-founders · 5+ years of professional experience
                </p>
              </div>
            </div>
          </div>
        </SectionReveal>
      </section>

      <section
        aria-labelledby="about-team-title"
        className="overflow-hidden border-y border-white/10 bg-black px-4 py-20 sm:px-6 sm:py-28 md:px-8"
      >
        <SectionReveal className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-5 border-b border-white/15 pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-white/80">
                The co-founders
              </p>
              <h2
                id="about-team-title"
                className="mt-4 text-3xl font-medium text-white sm:text-4xl"
              >
                Two founders. One bold team.
              </h2>
            </div>
            <p className="text-sm text-white/80">
              Aakif + Hamza · {STUDIO_TEAM_SIZE} team members
            </p>
          </div>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 sm:gap-6 lg:max-w-4xl lg:gap-10">
            {TEAM_MEMBERS.map((member, index) => (
              <TeamPortraitPreview
                key={member.name}
                member={member}
                index={index}
                headingLevel="h3"
              />
            ))}
          </div>
        </SectionReveal>
      </section>

      <section
        aria-labelledby="founder-story-title"
        className="border-b border-white/10 bg-[#101010] px-4 py-20 sm:px-6 sm:py-28 md:px-8"
      >
        <SectionReveal className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs uppercase tracking-[0.24em] text-white/80">
                Our story, in chapters
              </p>
              <h2
                id="founder-story-title"
                className="mt-5 max-w-xl text-3xl font-medium leading-[1.05] text-white sm:text-4xl"
              >
                Two founders set the direction.{" "}
                <span className="font-serif italic">
                  A team of {STUDIO_TEAM_SIZE} brings it to life.
                </span>
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
                A bigger team. A bolder story. The same obsession with doing
                the work well.
              </p>
            </div>
            <ol className="grid gap-4 lg:col-span-7">
              {FOUNDER_STORY.map((chapter) => (
                <li
                  key={chapter.number}
                  className="grid gap-3 border-t border-white/20 pt-5 sm:grid-cols-[auto_1fr] sm:gap-5"
                >
                  <span className="text-xs text-white/60">{chapter.number}</span>
                  <div>
                    <h3 className="text-xl font-medium text-white">
                      {chapter.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                      {chapter.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </SectionReveal>
      </section>

      <section
        aria-labelledby="about-principles-title"
        className="bg-black px-4 py-20 sm:px-6 sm:py-28 md:px-8"
      >
        <SectionReveal className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.24em] text-white/80">
              How we think
            </p>
            <h2
              id="about-principles-title"
              className="mt-5 text-3xl font-medium text-white sm:text-4xl md:text-5xl"
            >
              Principles behind the work.
            </h2>
          </div>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {STORY_PRINCIPLES.map((principle) => (
              <li
                key={principle.number}
                className="border-t border-white/20 pt-5"
              >
                <span className="text-xs text-white/60">{principle.number}</span>
                <h3 className="mt-6 text-xl font-medium text-white">
                  {principle.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  {principle.description}
                </p>
              </li>
            ))}
          </ol>
        </SectionReveal>
      </section>
    </>
  );
}

export default AboutPageContent;
