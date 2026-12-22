import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import SectionReveal from "./SectionReveal";
import { PROCESS_STEPS } from "../data/site";

export function HomeProcess() {
  return (
    <section
      aria-labelledby="home-process-title"
      className="bg-black px-4 py-20 sm:px-6 sm:py-28 md:px-8"
    >
      <SectionReveal className="mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-3xl bg-primary text-black">
          <div className="grid lg:grid-cols-12">
            <div className="p-6 sm:p-10 lg:col-span-5 lg:p-12">
              <p className="text-xs uppercase tracking-[0.24em] text-black/70">
                How we work
              </p>
              <h2
                id="home-process-title"
                className="mt-5 max-w-md text-4xl font-medium leading-[0.95] tracking-[-0.04em] sm:text-5xl lg:text-6xl"
              >
                From first idea to final pixel.
              </h2>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-black/70 sm:text-base">
                A clear, collaborative process that keeps design and development
                moving together—without unnecessary steps or guesswork.
              </p>
              <Link
                to="/approach"
                className="group mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-black py-2 pl-5 pr-3 text-sm font-medium text-primary"
              >
                Explore our approach
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:-translate-y-0"
                />
              </Link>
            </div>
            <ol className="grid gap-px bg-black/15 sm:grid-cols-2 lg:col-span-7">
              {PROCESS_STEPS.map((step) => (
                <li key={step.number} className="bg-primary p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-bold text-black/60">
                      {step.number}
                    </span>
                    <span className="h-px w-8 bg-black/30" aria-hidden="true" />
                  </div>
                  <h3 className="mt-8 text-2xl font-medium text-black">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-black/70">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}

export default HomeProcess;
