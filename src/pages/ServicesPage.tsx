import { ArrowUpRight, Check, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import SectionReveal from "../components/SectionReveal";
import CallToAction from "../components/CallToAction";
import { TEXT_CARDS } from "../components/features/data";
import { FAQS } from "../data/site";

export function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Services that cover the whole website."
        description="From the first page structure to the final interface details, we bring design and development together around your business goals."
      >
        <Link
          to="/contact"
          className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-primary py-2 pl-5 pr-3 text-sm font-medium text-black"
        >
          Ask about a service
          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:-translate-y-0"
          />
        </Link>
      </PageHero>

      <section
        aria-labelledby="service-list-title"
        className="bg-black px-4 py-20 sm:px-6 sm:py-28 md:px-8"
      >
        <SectionReveal className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="mb-4 text-xs uppercase tracking-[0.24em] text-primary/80">
              What we can help with
            </p>
            <h2
              id="service-list-title"
              className="text-3xl font-medium leading-tight text-primary sm:text-4xl md:text-5xl"
            >
              Choose a starting point.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-primary/80 sm:text-base">
              Every engagement is scoped around what your business actually
              needs. These services can be combined into one cohesive website
              project.
            </p>
          </div>

          <div className="mt-12 space-y-4">
            {TEXT_CARDS.map((card) => (
              <article
                key={card.slug}
                id={card.slug}
                aria-labelledby={`${card.slug}-title`}
                className="scroll-mt-28 rounded-3xl border border-primary/15 bg-[#101010] p-6 sm:p-8 md:p-10"
              >
                <div className="grid gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <span className="text-xs text-primary/80">{card.number}</span>
                    <h3
                      id={`${card.slug}-title`}
                      className="mt-5 text-2xl font-medium leading-tight text-primary sm:text-3xl"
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
                  <div className="lg:col-span-7">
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
                      className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
                    >
                      Discuss {card.title.replace(".", "")}
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </SectionReveal>
      </section>

      <section
        aria-labelledby="faq-title"
        className="border-y border-primary/10 bg-[#101010] px-4 py-20 sm:px-6 sm:py-28 md:px-8"
      >
        <SectionReveal className="mx-auto max-w-4xl">
          <p className="mb-4 text-xs uppercase tracking-[0.24em] text-primary/80">
            Good to know
          </p>
          <h2
            id="faq-title"
            className="text-3xl font-medium text-primary sm:text-4xl"
          >
            Frequently asked questions.
          </h2>
          <div className="mt-8 divide-y divide-primary/15 border-y border-primary/15">
            {FAQS.map((faq) => (
              <details key={faq.question} className="group py-1">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 rounded-md py-4 text-left text-base font-medium text-primary sm:text-lg">
                  <span>{faq.question}</span>
                  <Plus
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 transition-transform group-open:rotate-45 motion-reduce:transition-none"
                  />
                </summary>
                <p className="max-w-3xl pb-6 pr-8 text-sm leading-relaxed text-primary/80 sm:text-base">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </SectionReveal>
      </section>

      <CallToAction
        title="Not sure which service fits?"
        description="Tell us what you’re trying to achieve and we’ll help you identify a practical starting point."
      />
    </>
  );
}

export default ServicesPage;
