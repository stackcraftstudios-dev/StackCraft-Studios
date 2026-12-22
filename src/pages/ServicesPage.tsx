import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import ServiceMenu from "../components/services/ServiceMenu";
import CallToAction from "../components/CallToAction";
import { TEXT_CARDS } from "../components/features/data";

export function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Services that cover the whole website."
        description="From the first page structure to the final interface details, we bring design and development together around your business goals."
        variant="split"
        aside={
          <nav
            aria-label="Service sections"
            className="rounded-3xl border border-primary/15 bg-black/40 p-6"
          >
            <p className="text-xs uppercase tracking-[0.24em] text-primary/80">
              Service index
            </p>
            <ol className="mt-5 space-y-2">
              {TEXT_CARDS.map((card) => (
                <li key={card.slug}>
                  <Link
                    to={`/services#${card.slug}`}
                    className="flex min-h-11 items-center gap-4 rounded-md text-sm text-primary/80 hover:text-primary"
                  >
                    <span className="text-xs text-primary/70">{card.number}</span>
                    <span>{card.title.replace(".", "")}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        }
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
      <ServiceMenu />
      <CallToAction
        eyebrow="Services next"
        tone="light"
        title="Not sure which service fits?"
        description="Tell us what you’re trying to achieve and we’ll help you identify a practical starting point."
      />
    </>
  );
}

export default ServicesPage;
