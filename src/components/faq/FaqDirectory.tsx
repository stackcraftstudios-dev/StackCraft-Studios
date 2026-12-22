import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import SectionReveal from "../SectionReveal";
import FaqAccordion from "../FaqAccordion";
import { FAQS } from "../../data/site";
import { CONTACT_EMAIL, CONTACT_HREF } from "../../constants";

export function FaqDirectory() {
  return (
    <section
      aria-labelledby="faq-directory-title"
      className="bg-black px-4 py-20 sm:px-6 sm:py-28 md:px-8"
    >
      <SectionReveal className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-xs uppercase tracking-[0.24em] text-primary/80">
            FAQ / 01
          </p>
          <h2
            id="faq-directory-title"
            className="mt-5 text-3xl font-medium leading-tight text-primary sm:text-4xl"
          >
            A little clarity before we begin.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-primary/80 sm:text-base">
            Practical answers about working with StackCraft Studios, from
            existing brands to website improvements and content.
          </p>
          <div className="mt-8 rounded-3xl bg-primary p-6 text-black">
            <p className="text-xs uppercase tracking-[0.2em] text-black/60">
              Still curious?
            </p>
            <a
              href={CONTACT_HREF}
              className="mt-4 inline-flex min-h-11 max-w-full items-center break-all text-sm font-medium underline decoration-black/30 underline-offset-4 hover:decoration-black"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
        <div className="lg:col-span-8">
          <FaqAccordion items={FAQS} numbered />
          <Link
            to="/services"
            className="group mt-7 inline-flex min-h-11 items-center gap-2 text-sm text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
          >
            Explore services
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:-translate-y-0"
            />
          </Link>
        </div>
      </SectionReveal>
    </section>
  );
}

export default FaqDirectory;
