import { ArrowUpRight, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import SectionReveal from "./SectionReveal";
import { FAQS } from "../data/site";

const HOME_FAQS = FAQS.slice(0, 3);

interface HomeFaqProps {
  standalone?: boolean;
}

export function HomeFaq({ standalone = false }: HomeFaqProps) {
  const faqs = standalone ? FAQS : HOME_FAQS;
  const faqHref = standalone ? "/services" : "/faq";
  const faqLabel = standalone ? "Explore services" : "Read all FAQs";

  return (
    <section
      aria-labelledby="home-faq-title"
      className="border-y border-primary/10 bg-[#101010] px-4 py-20 sm:px-6 sm:py-28 md:px-8"
    >
      <SectionReveal className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs uppercase tracking-[0.24em] text-primary/80">
            Questions, answered
          </p>
          <h2
            id="home-faq-title"
            className="mt-5 text-3xl font-medium leading-tight text-primary sm:text-4xl md:text-5xl"
          >
            Before we start.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-primary/80 sm:text-base">
            A few useful answers about working with StackCraft Studios. For the
            full service details, take a look at our services page.
          </p>
          <Link
            to={faqHref}
            className="group mt-7 inline-flex min-h-11 items-center gap-2 text-sm text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
          >
            {faqLabel}
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:-translate-y-0"
            />
          </Link>
        </div>
        <div className="divide-y divide-primary/15 border-y border-primary/15 lg:col-span-7">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-1">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 rounded-md py-4 text-left text-base font-medium text-primary sm:text-lg">
                <span>{faq.question}</span>
                <Plus
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 transition-transform group-open:rotate-45 motion-reduce:transition-none"
                />
              </summary>
              <p className="max-w-2xl pb-6 pr-8 text-sm leading-relaxed text-primary/80 sm:text-base">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </SectionReveal>
    </section>
  );
}

export default HomeFaq;
