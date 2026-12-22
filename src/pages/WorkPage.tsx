import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import SectionReveal from "../components/SectionReveal";
import CallToAction from "../components/CallToAction";
import { TEXT_CARDS } from "../components/features/data";
import { PROJECT_CHECKLIST } from "../data/site";

export function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Work & capabilities"
        title="Work, with purpose."
        description="Explore the kinds of digital projects we build for businesses—from a clear first impression to a reliable foundation for growth."
      >
        <Link
          to="/contact"
          className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-primary py-2 pl-5 pr-3 text-sm font-medium text-black"
        >
          Discuss a project
          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:-translate-y-0"
          />
        </Link>
      </PageHero>

      <section
        aria-labelledby="project-directions-title"
        className="bg-black px-4 py-20 sm:px-6 sm:py-28 md:px-8"
      >
        <SectionReveal className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="mb-4 text-xs uppercase tracking-[0.24em] text-primary/80">
              Project directions
            </p>
            <h2
              id="project-directions-title"
              className="text-3xl font-medium leading-tight text-primary sm:text-4xl md:text-5xl"
            >
              A website should support the next step.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-primary/80 sm:text-base">
              These are the project directions we can help shape. We’ll tailor
              the final scope around your business, audience, and goals rather
              than forcing a one-size-fits-all package.
            </p>
          </div>

          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {TEXT_CARDS.map((card) => (
              <article
                key={card.slug}
                aria-labelledby={`work-${card.slug}`}
                className="flex flex-col rounded-3xl border border-primary/15 bg-[#101010] p-6 sm:p-8"
              >
                <span className="text-xs text-primary/80">{card.number}</span>
                <h3
                  id={`work-${card.slug}`}
                  className="mt-8 text-2xl font-medium leading-tight text-primary"
                >
                  {card.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-primary/80">
                  {card.description}
                </p>
                <p className="mt-5 text-sm leading-relaxed text-primary/80">
                  <strong className="font-bold text-primary">Best for:</strong>{" "}
                  {card.bestFor}
                </p>
                <ul className="mt-6 space-y-3">
                  {card.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm leading-relaxed text-primary/80"
                    >
                      <Check
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className="mt-8 inline-flex min-h-11 items-center gap-2 self-start text-sm text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
                >
                  Discuss this project
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </SectionReveal>
      </section>

      <section
        aria-labelledby="first-conversation-title"
        className="border-y border-primary/10 bg-[#101010] px-4 py-20 sm:px-6 md:px-8"
      >
        <SectionReveal className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.24em] text-primary/80">
              Before we begin
            </p>
            <h2
              id="first-conversation-title"
              className="text-3xl font-medium text-primary sm:text-4xl"
            >
              What to bring to the first conversation.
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

      <CallToAction
        title="Let’s shape the right project for you."
        description="Share your business goals and we’ll discuss which services and deliverables fit best."
      />
    </>
  );
}

export default WorkPage;
