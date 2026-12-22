import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import SectionReveal from "./SectionReveal";
import TiltCard from "./TiltCard";

const VALUES = [
  {
    number: "01",
    title: "Clear by design",
    description:
      "We prioritize the information and actions that matter, so visitors can understand your business without friction.",
  },
  {
    number: "02",
    title: "Built for every screen",
    description:
      "Responsive layouts and thoughtful component structure help the experience feel consistent on phones, tablets, and desktops.",
  },
  {
    number: "03",
    title: "Accessible from the start",
    description:
      "Semantic structure, keyboard navigation, focus states, and reduced-motion support are part of our working approach.",
  },
];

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
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {VALUES.map((value) => (
            <TiltCard key={value.number} className="h-full">
              <article className="h-full rounded-2xl border border-primary/10 bg-[#101010] p-6 sm:p-8">
                <span className="text-xs text-primary/80">{value.number}</span>
                <h3 className="mt-8 text-xl font-medium text-primary">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-primary/80">
                  {value.description}
                </p>
              </article>
            </TiltCard>
          ))}
        </div>
      </SectionReveal>
    </section>
  );
}

export default HomeDetails;
