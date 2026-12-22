import { Check } from "lucide-react";
import SectionReveal from "../SectionReveal";
import {
  ACCESSIBILITY_FEATURES,
  PROCESS_STEPS,
  PROJECT_CHECKLIST,
} from "../../data/site";

export function ApproachTimeline() {
  return (
    <>
      <section
        aria-labelledby="process-title"
        className="bg-black px-4 py-20 sm:px-6 sm:py-28 md:px-8"
      >
        <SectionReveal className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.24em] text-primary/80">
              How we work
            </p>
            <h2
              id="process-title"
              className="mt-5 text-3xl font-medium leading-tight text-primary sm:text-4xl md:text-5xl"
            >
              Four steps. No unnecessary mystery.
            </h2>
          </div>
          <ol className="relative mt-12 space-y-4">
            <span
              aria-hidden="true"
              className="absolute bottom-8 left-5 top-8 w-px bg-primary/20"
            />
            {PROCESS_STEPS.map((step) => (
              <li key={step.number} className="relative pl-14 sm:pl-16">
                <span className="absolute left-0 top-6 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-xs font-bold text-black">
                  {step.number}
                </span>
                <article className="rounded-3xl border border-primary/15 bg-[#101010] p-6 sm:p-8">
                  <div className="grid gap-6 lg:grid-cols-12">
                    <div className="lg:col-span-4">
                      <p className="text-xs uppercase tracking-[0.2em] text-primary/60">
                        Step {step.number}
                      </p>
                      <h3 className="mt-4 text-2xl font-medium text-primary sm:text-3xl">
                        {step.title}
                      </h3>
                    </div>
                    <div className="lg:col-span-8">
                      <p className="text-sm leading-relaxed text-primary/80 sm:text-base">
                        {step.description}
                      </p>
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {step.outputs.map((output) => (
                          <li
                            key={output}
                            className="rounded-full border border-primary/20 px-3 py-1 text-xs text-primary/80"
                          >
                            {output}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </SectionReveal>
      </section>

      <section
        aria-labelledby="working-standard-title"
        className="bg-primary px-4 py-20 text-black sm:px-6 sm:py-28 md:px-8"
      >
        <SectionReveal className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-black/60">
              Your input
            </p>
            <h2
              id="working-standard-title"
              className="mt-5 text-3xl font-medium text-black sm:text-4xl"
            >
              What we need from you.
            </h2>
            <ul className="mt-7 space-y-4">
              {PROJECT_CHECKLIST.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border-b border-black/15 pb-4 text-sm leading-relaxed text-black/70 last:border-0"
                >
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-black"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-black/60">
              Our working standard
            </p>
            <h2 className="mt-5 text-3xl font-medium text-black sm:text-4xl">
              Accessibility and performance are part of the brief.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-black/70 sm:text-base">
              We consider these details while shaping the experience, not as an
              afterthought before launch.
            </p>
            <ul className="mt-7 space-y-4">
              {ACCESSIBILITY_FEATURES.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-black/70"
                >
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-black"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </SectionReveal>
      </section>
    </>
  );
}

export default ApproachTimeline;
