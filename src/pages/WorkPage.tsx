import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import WorkIndex from "../components/work/WorkIndex";
import CallToAction from "../components/CallToAction";

export function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Work & capabilities"
        title="Work, with purpose."
        description="Explore the kinds of digital projects we build for businesses—from a clear first impression to a reliable foundation for growth."
        variant="bold"
      >
        <Link
          to="/contact"
          className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-primary py-2 pl-5 pr-3 text-sm font-medium text-black"
        >
          Discuss a project
          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:-translate-y-0"
          />
        </Link>
      </PageHero>
      <WorkIndex />
      <CallToAction
        eyebrow="Work next"
        title="Let’s shape the right project for you."
        description="Share your business goals and we’ll discuss which services and deliverables fit best."
      />
    </>
  );
}

export default WorkPage;
