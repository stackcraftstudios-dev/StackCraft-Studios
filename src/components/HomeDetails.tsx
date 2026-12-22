import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import SectionReveal from "./SectionReveal";
import { STUDIO_VALUES } from "../data/values";

interface HomeDetailsProps {
  standalone?: boolean;
}

export function HomeDetails({ standalone = false }: HomeDetailsProps) {
  const detailsHref = standalone ? "/approach" : "/values";
  const detailsLabel = standalone ? "See our approach" : "Explore our values";

  return (
    <section
      aria-labelledby="home-details-title"
      className="bg-black px-4 py-20 sm:px-6 sm:py-28 md:px-8"
    >
      <SectionReveal className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 border-b border-primary/15 pb-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="mb-4 text-xs uppercase tracking-[0.24em] text-primary/80">
              The StackCraft difference
            </p>
            <h2
              id="home-details-title"
              className="text-3xl font-medium leading-tight text-primary sm:text-4xl md:text-5xl"
            >
              Built around your business, not a template.
            </h2>
          </div>
          <Link
            to={detailsHref}
            className="group inline-flex min-h-11 items-center gap-2 self-start text-sm text-primary md:self-auto"
          >
            {detailsLabel}
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
            />
          </Link>
        </div>
        <div className="grid md:grid-cols-3">
          {STUDIO_VALUES.map((value, index) => (
            <article
              key={value.number}
              className={`border-t border-primary/20 py-7 md:py-8 ${
                index === 0
                  ? "md:pr-8"
                  : "md:border-l md:border-primary/20 md:pl-8"
              }`}
            >
              <span className="text-xs text-primary/70">{value.number}</span>
              <h3 className="mt-6 font-serif text-2xl italic text-primary sm:text-3xl">
                {value.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-primary/80 sm:text-base">
                {value.description}
              </p>
            </article>
          ))}
        </div>
      </SectionReveal>
    </section>
  );
}

export default HomeDetails;
