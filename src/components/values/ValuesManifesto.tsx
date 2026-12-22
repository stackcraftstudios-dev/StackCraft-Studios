import { Check } from "lucide-react";
import SectionReveal from "../SectionReveal";
import { ACCESSIBILITY_FEATURES } from "../../data/site";
import { STUDIO_VALUES } from "../../data/values";

export function ValuesManifesto() {
  return (
    <>
      <section
        aria-labelledby="values-list-title"
        className="bg-black px-4 py-20 sm:px-6 sm:py-28 md:px-8"
      >
        <SectionReveal className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs uppercase tracking-[0.24em] text-primary/80">
                The StackCraft difference
              </p>
              <h2
                id="values-list-title"
                className="mt-5 max-w-3xl text-3xl font-medium leading-tight text-primary sm:text-4xl md:text-5xl"
              >
                Built around your business, not a template.
              </h2>
            </div>
            <div className="lg:col-span-4 lg:justify-self-end">
              <p className="text-7xl font-medium leading-none tracking-[-0.06em] text-primary/30">
                03
              </p>
              <p className="mt-3 text-sm text-primary/80">principles we return to</p>
            </div>
          </div>
          <div className="mt-12 border-t border-primary/15">
            {STUDIO_VALUES.map((value) => (
              <article
                key={value.number}
                className="grid gap-4 border-b border-primary/15 py-8 md:grid-cols-12"
              >
                <span className="text-5xl font-medium leading-none tracking-[-0.06em] text-primary/60 md:col-span-2">
                  {value.number}
                </span>
                <h3 className="text-2xl font-medium text-primary md:col-span-5">
                  {value.title}
                </h3>
                <p className="max-w-xl text-sm leading-relaxed text-primary/80 sm:text-base md:col-span-5">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </SectionReveal>
      </section>

      <section
        aria-labelledby="values-standard-title"
        className="bg-primary px-4 py-20 text-black sm:px-6 sm:py-28 md:px-8"
      >
        <SectionReveal className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.24em] text-black/60">
              Our working standard
            </p>
            <h2
              id="values-standard-title"
              className="mt-5 text-3xl font-medium text-black sm:text-4xl"
            >
              Accessible from the start.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-black/70 sm:text-base">
              These are not afterthoughts. They are part of how we shape the
              experience.
            </p>
          </div>
          <ul className="space-y-4 lg:col-span-7">
            {ACCESSIBILITY_FEATURES.map((item) => (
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
        </SectionReveal>
      </section>
    </>
  );
}

export default ValuesManifesto;
