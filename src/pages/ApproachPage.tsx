import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import SectionReveal from "../components/SectionReveal";
import CallToAction from "../components/CallToAction";
import {
  ACCESSIBILITY_FEATURES,
  PROCESS_STEPS,
  PROJECT_CHECKLIST,
} from "../data/site";

export function ApproachPage() {
  return (
    <>
      <PageHero
        eyebrow="Approach"
        title="A clear process, from idea to launch."
        description="We keep the work collaborative and easy to follow, with clear inputs, visible decisions, and a website built around real business needs."
      >
        <Link
          to="/contact"
          className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-primary py-2 pl-5 pr-3 text-sm font-medium text-black"
        >
          Start the conversation
          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:-translate-y-0"
          />
        </Link>
      </PageHero>

      <section
        aria-labelledby="process-title"
        className="bg-black px-4 py-20 sm:px-6 sm:py-28 md:px-8"
      >
        <SectionReveal className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="mb-4 text-xs uppercase tracking-[0.24em] text-primary/80">
              How we work
            </p>
            <h2
              id="process-title"
              className="text-3xl font-medium leading-tight text-primary sm:text-4xl md:text-5xl"
            >
              Four steps. No unnecessary mystery.
            </h2>
          </div>
          <ol className="mt-12 grid gap-4 md:grid-cols-2">
            {PROCESS_STEPS.map((step) => (
              <li key={step.number}>
                <article className="h-full rounded-3xl border border-primary/15 bg-[#101010] p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs text-primary/80">{step.number}</span>
                    <span className="text-xs uppercase tracking-[0.2em] text-primary/80">
                      Step
                    </span>
                  </div>
                  <h3 className="mt-8 text-2xl font-medium text-primary sm:text-3xl">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-primary/80 sm:text-base">
                    {step.description}
                  </p>
                  <ul className="mt-6 space-y-2">
                    {step.outputs.map((output) => (
                      <li
                        key={output}
                        className="flex items-start gap-2 text-sm text-primary/80"
                      >
                        <Check
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        />
                        {output}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
        </SectionReveal>
      </section>

      <section
        aria-labelledby="working-standard-title"
        className="border-y border-primary/10 bg-[#101010] px-4 py-20 sm:px-6 sm:py-28 md:px-8"
      >
        <SectionReveal className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.24em] text-primary/80">
              Your input
            </p>
            <h2
              id="working-standard-title"
              className="text-3xl font-medium text-primary sm:text-4xl"
            >
              What we need from you.
            </h2>
            <ul className="mt-7 space-y-4">
              {PROJECT_CHECKLIST.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border-b border-primary/10 pb-4 text-sm leading-relaxed text-primary/80 last:border-0"
                >
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.24em] text-primary/80">
              Our working standard
            </p>
            <h2 className="text-3xl font-medium text-primary sm:text-4xl">
              Accessibility and performance are part of the brief.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-primary/80 sm:text-base">
              We consider these details while shaping the experience, not as an
              afterthought before launch.
            </p>
            <ul className="mt-7 space-y-4">
              {ACCESSIBILITY_FEATURES.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-primary/80"
                >
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </SectionReveal>
      </section>

      <CallToAction
        title="Ready for a clearer website?"
        description="Tell us where you are today and what you want to improve. We’ll discuss a practical path forward."
      />
    </>
  );
}

export default ApproachPage;
