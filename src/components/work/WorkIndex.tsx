import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import SectionReveal from "../SectionReveal";
import { TEXT_CARDS } from "../features/data";
import { PROJECT_CHECKLIST } from "../../data/site";

export function WorkIndex() {
  return (
    <>
      <section
        aria-labelledby="work-index-title"
        className="bg-primary px-4 py-20 text-black sm:px-6 sm:py-28 md:px-8"
      >
        <SectionReveal className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs uppercase tracking-[0.24em] text-black/60">
                Project index
              </p>
              <h2
                id="work-index-title"
                className="mt-5 text-3xl font-medium leading-tight sm:text-4xl md:text-5xl"
              >
                Capabilities, in context.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-black/70 lg:col-span-5 lg:justify-self-end">
              Choose a direction, then tell us what your business needs. We’ll
              shape the final scope around the goal.
            </p>
          </div>
          <div className="mt-12 border-t border-black/20">
            {TEXT_CARDS.map((card) => (
              <article
                key={card.slug}
                className="grid gap-6 border-b border-black/20 py-8 lg:grid-cols-12"
              >
                <span className="text-5xl font-medium leading-none tracking-[-0.06em] text-black/60 lg:col-span-2">
                  {card.number}
                </span>
                <div className="lg:col-span-5">
                  <h3 className="text-2xl font-medium leading-tight sm:text-3xl">
                    {card.title}
                  </h3>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-black/70 sm:text-base">
                    {card.description}
                  </p>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-sm leading-relaxed text-black/70">
                    <strong className="font-bold text-black">Best for:</strong>{" "}
                    {card.bestFor}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {card.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-black/20 px-3 py-1 text-xs"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={`/services#${card.slug}`}
                    className="group mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium underline decoration-black/30 underline-offset-4 hover:decoration-black"
                  >
                    Explore this service
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:-translate-y-0"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </SectionReveal>
      </section>

      <section
        aria-labelledby="first-conversation-title"
        className="bg-black px-4 py-20 sm:px-6 sm:py-28 md:px-8"
      >
        <SectionReveal className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-primary/80">
              Before we begin
            </p>
            <h2
              id="first-conversation-title"
              className="mt-5 text-3xl font-medium text-primary sm:text-4xl"
            >
              Bring the goal, not a finished brief.
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-primary/80 sm:text-base">
              You do not need a complete brief. A clear goal and a few details
              are enough to start.
            </p>
          </div>
          <ul className="space-y-4">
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
        </SectionReveal>
      </section>
    </>
  );
}

export default WorkIndex;
