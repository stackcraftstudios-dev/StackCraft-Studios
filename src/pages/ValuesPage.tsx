import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import ValuesManifesto from "../components/values/ValuesManifesto";
import CallToAction from "../components/CallToAction";

export function ValuesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our values"
        title="Built around what matters."
        description="Clear thinking, careful building, and accessible experiences are the principles behind every StackCraft Studios project."
        variant="manifesto"
        tone="light"
      >
        <Link
          to="/approach"
          className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-black py-2 pl-5 pr-3 text-sm font-medium text-primary"
        >
          See our approach
          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:-translate-y-0"
          />
        </Link>
      </PageHero>
      <ValuesManifesto />
      <CallToAction
        eyebrow="Values next"
        title="Bring us your next idea."
        description="We’ll help shape a website around your business, audience, and goals."
      />
    </>
  );
}

export default ValuesPage;
