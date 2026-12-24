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
        scene="finale"
      >
        <Link to="/approach" className="hm-btn">
          See our approach
          <ArrowUpRight aria-hidden="true" />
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
