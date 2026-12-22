import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import SectionReveal from "../SectionReveal";
import FaqAccordion from "../FaqAccordion";
import { TEXT_CARDS } from "../features/data";
import { FAQS } from "../../data/site";

export function ServiceMenu() {
  return (
    <>
      <section
        aria-labelledby="service-menu-title"
        className="bg-black px-4 py-20 sm:px-6 sm:py-28 md:px-8"
      >
        <SectionReveal className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.24em] text-primary/80">
              Service menu
            </p>
            <h2
              id="service-menu-title"
              className="mt-5 text-3xl font-medium leading-tight text-primary sm:text-4xl md:text-5xl"
            >
              Choose a starting point.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-primary/80 sm:text-base">
              Every engagement is scoped around what your business actually
              needs. These services can be combined into one cohesive project.
            </p>
          </div>
          <div className="mt-12 space-y-4">
            {TEXT_CARDS.map((card) => (
              <article
                key={card.slug}
                id={card.slug}
                aria-labelledby={`${card.slug}-title`}
                className="scroll-mt-28 overflow-hidden rounded-3xl border border-primary/15 bg-[#101010]"
              >
                <div className="grid lg:grid-cols-12">
                  <div className="border-b border-primary/10 p-6 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r">
                    <span className="text-xs text-primary/60">{card.number}</span>
                    <h3
                      id={`${card.slug}-title`}
                      className="mt-6 text-2xl font-medium leading-tight text-primary sm:text-3xl"
                    >
                      {card.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-primary/80 sm:text-base">
                      {card.description}
                    </p>
                    <p className="mt-5 text-sm leading-relaxed text-primary/80">
                      <strong className="font-bold text-primary">Best for:</strong>{" "}
                      {card.bestFor}
                    </p>
                  </div>
                  <div className="p-6 sm:p-8 lg:col-span-7">
                    <h4 className="text-xs uppercase tracking-[0.2em] text-primary/80">
                      Typical deliverables
                    </h4>
                    <ul className="mt-5 grid gap-3 sm:grid-cols-2">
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
                      className="group mt-8 inline-flex min-h-11 items-center gap-2 text-sm text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
                    >
                      Discuss {card.title.replace(".", "")}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:-translate-y-0"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </SectionReveal>
      </section>

      <section
        aria-labelledby="services-faq-title"
        className="bg-primary px-4 py-20 text-black sm:px-6 sm:py-28 md:px-8"
      >
        <SectionReveal className="mx-auto max-w-4xl">
          <p className="text-xs uppercase tracking-[0.24em] text-black/60">
            Good to know
          </p>
          <h2
            id="services-faq-title"
            className="mt-5 text-3xl font-medium text-black sm:text-4xl"
          >
            Frequently asked questions.
          </h2>
          <div className="mt-8">
            <FaqAccordion items={FAQS} tone="light" />
          </div>
          <Link
            to="/faq"
            className="group mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-medium underline decoration-black/30 underline-offset-4 hover:decoration-black"
          >
            Read all FAQs
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:-translate-y-0"
            />
          </Link>
        </SectionReveal>
      </section>
    </>
  );
}

export default ServiceMenu;
