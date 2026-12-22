import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import SectionReveal from "../SectionReveal";
import TiltCard from "../TiltCard";
import {
  ABOUT_BODY_TEXT,
  ABOUT_SECONDARY_TEXT,
  STORY_PRINCIPLES,
  TEAM_MEMBERS,
} from "./data";

export function AboutPageContent() {
  return (
    <>
      <section
        aria-labelledby="studio-story-title"
        className="bg-black px-4 py-20 sm:px-6 sm:py-28 md:px-8"
      >
        <SectionReveal className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.24em] text-primary/80">
              The studio
            </p>
            <h2
              id="studio-story-title"
              className="mt-5 max-w-3xl text-3xl font-medium leading-[1.05] text-primary sm:text-4xl md:text-5xl"
            >
              A small studio with a{" "}
              <span className="font-serif italic">shared standard.</span>
            </h2>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-primary/80 sm:text-lg">
              {ABOUT_BODY_TEXT}
            </p>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-primary/80 sm:text-base">
              {ABOUT_SECONDARY_TEXT}
            </p>
            <Link
              to="/approach"
              className="group mt-8 inline-flex min-h-11 items-center gap-2 text-sm text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
            >
              See how we work
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:-translate-y-0"
              />
            </Link>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-primary p-6 text-black sm:p-8">
              <p className="text-xs uppercase tracking-[0.24em] text-black/60">
                The short version
              </p>
              <p className="mt-8 text-7xl font-medium leading-none tracking-[-0.06em]">
                5+
              </p>
              <p className="mt-3 text-sm font-medium">years of professional experience</p>
              <div className="mt-8 border-t border-black/20 pt-5">
                <p className="text-lg font-medium">Aakif + Hamza</p>
                <p className="mt-2 text-sm leading-relaxed text-black/70">
                  Web design and development, brought together under one roof.
                </p>
              </div>
            </div>
          </div>
        </SectionReveal>
      </section>

      <section
        aria-labelledby="about-team-title"
        className="border-y border-primary/10 bg-[#101010] px-4 py-20 sm:px-6 sm:py-28 md:px-8"
      >
        <SectionReveal className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-5 border-b border-primary/15 pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-primary/80">
                The people
              </p>
              <h2
                id="about-team-title"
                className="mt-4 text-3xl font-medium text-primary sm:text-4xl"
              >
                Two friends. One studio.
              </h2>
            </div>
            <p className="text-sm text-primary/80">Aakif + Hamza</p>
          </div>
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {TEAM_MEMBERS.map((member) => (
              <TiltCard key={member.name} className="h-full">
                <article className="grid h-full gap-6 rounded-3xl border border-primary/15 bg-black/40 p-5 sm:grid-cols-[minmax(0,200px)_1fr] sm:items-center sm:p-6 xl:grid-cols-[minmax(0,240px)_1fr]">
                  <div className="mx-auto aspect-[4/5] w-full max-w-[240px] overflow-hidden rounded-2xl bg-[#1a1a1a]">
                    <img
                      src={member.image}
                      alt={member.alt}
                      width={member.width}
                      height={member.height}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03] motion-reduce:transition-none motion-reduce:hover:scale-100"
                    />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-primary/70">
                      StackCraft Studios
                    </p>
                    <h3 className="mt-3 text-3xl font-medium text-primary">
                      {member.name}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-primary/80">
                      Part of a two-friend studio focused on thoughtful web design
                      and reliable development.
                    </p>
                  </div>
                </article>
              </TiltCard>
            ))}
          </div>
        </SectionReveal>
      </section>

      <section
        aria-labelledby="about-principles-title"
        className="bg-black px-4 py-20 sm:px-6 sm:py-28 md:px-8"
      >
        <SectionReveal className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.24em] text-primary/80">
              How we think
            </p>
            <h2
              id="about-principles-title"
              className="mt-5 text-3xl font-medium text-primary sm:text-4xl md:text-5xl"
            >
              Principles behind the work.
            </h2>
          </div>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {STORY_PRINCIPLES.map((principle) => (
              <li
                key={principle.number}
                className="border-t border-primary/20 pt-5"
              >
                <span className="text-xs text-primary/60">{principle.number}</span>
                <h3 className="mt-6 text-xl font-medium text-primary">
                  {principle.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-primary/80">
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
