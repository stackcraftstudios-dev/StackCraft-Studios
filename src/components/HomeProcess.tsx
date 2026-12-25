import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import SectionReveal from "./SectionReveal";
import { PROCESS_STEPS } from "../data/site";

export function HomeProcess() {
  return (
    <section
      aria-labelledby="home-process-title"
      className="bg-raised px-4 py-20 text-primary sm:px-6 sm:py-28 md:px-8"
    >
      <SectionReveal className="mx-auto max-w-7xl">
        <div className="grid gap-7 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.24em] text-primary/60">
              How we work
            </p>
            <h2
              id="home-process-title"
              className="mt-5 max-w-3xl text-4xl font-medium leading-[0.95] tracking-[-0.04em] sm:text-5xl lg:text-6xl"
            >
              From first idea to final pixel.
            </h2>
          </div>
          <div className="max-w-md lg:col-span-5 lg:justify-self-end">
            <p className="text-sm leading-relaxed text-primary/70 sm:text-base">
              A clear, collaborative process that keeps design and development
              moving together—without unnecessary steps or guesswork.
            </p>
            <Link
              to="/approach"
              className="group mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary py-2 pl-5 pr-3 text-sm font-medium text-black"
            >
              Explore our approach
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:-translate-y-0"
              />
            </Link>
          </div>
        </div>

        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <li key={step.number} className="border-t border-primary/30 pt-5">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-bold text-primary/70">
                  {step.number}
                </span>
                <span className="h-px w-8 bg-primary/30" aria-hidden="true" />
              </div>
              <h3 className="mt-6 text-2xl font-medium text-primary">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-primary/70">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </SectionReveal>
    </section>
  );
}

export default HomeProcess;
