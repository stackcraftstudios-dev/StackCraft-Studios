import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import SectionReveal from "./SectionReveal";
import VideoFeatureCard from "./features/VideoFeatureCard";
import { TEXT_CARDS } from "./features/data";

export function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="bg-black px-4 py-20 sm:px-6 sm:py-28 md:px-8"
    >
      <SectionReveal className="mx-auto max-w-7xl">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="mb-5 text-xs uppercase tracking-[0.24em] text-primary/80">
              Capabilities
            </p>
            <h2
              id="features-title"
              className="max-w-4xl text-4xl font-medium leading-[0.95] tracking-[-0.04em] text-primary sm:text-5xl md:text-6xl"
            >
              Websites designed and built for businesses.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-primary/80 lg:col-span-4 lg:justify-self-end">
            Thoughtful design. Reliable code. Real results.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <VideoFeatureCard index={0} />
          </div>
          <div className="lg:col-span-7">
            {TEXT_CARDS.map((card) => (
              <article
                key={card.slug}
                className="grid gap-4 border-t border-primary/15 py-7 last:border-b sm:grid-cols-[auto_1fr] sm:gap-5"
              >
                <span className="text-sm text-primary/70">{card.number}</span>
                <div>
                  <h3 className="text-2xl font-medium leading-tight text-primary sm:text-3xl">
                    {card.title}
                  </h3>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-primary/80 sm:text-base">
                    {card.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs leading-relaxed text-primary/70">
                    {card.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <Link
                    to={`/services#${card.slug}`}
                    className="group mt-5 inline-flex min-h-11 items-center gap-2 text-sm text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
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
        </div>
      </SectionReveal>
    </section>
  );
}

export default Features;
