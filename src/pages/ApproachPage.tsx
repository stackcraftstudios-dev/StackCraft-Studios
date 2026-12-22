import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import ApproachTimeline from "../components/approach/ApproachTimeline";
import CallToAction from "../components/CallToAction";
import { PROCESS_STEPS } from "../data/site";

export function ApproachPage() {
  return (
    <>
      <PageHero
        eyebrow="Approach"
        title="A clear process, from idea to launch."
        description="We keep the work collaborative and easy to follow, with clear inputs, visible decisions, and a website built around real business needs."
        variant="split"
        tone="light"
        aside={
          <div className="rounded-3xl bg-black p-6 text-primary sm:p-8">
            <p className="text-xs uppercase tracking-[0.24em] text-primary/80">
              Process index
            </p>
            <ol className="mt-5 space-y-2">
              {PROCESS_STEPS.map((step) => (
                <li
                  key={step.number}
                  className="flex items-center gap-4 border-b border-primary/10 pb-2 last:border-0"
                >
                  <span className="text-xs text-primary/70">{step.number}</span>
                  <span className="text-sm">{step.title}</span>
                </li>
              ))}
            </ol>
          </div>
        }
      >
        <Link
          to="/contact"
          className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-black py-2 pl-5 pr-3 text-sm font-medium text-primary"
        >
          Start the conversation
          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:-translate-y-0"
          />
        </Link>
      </PageHero>
      <ApproachTimeline />
      <CallToAction
        eyebrow="Approach next"
        title="Ready for a clearer website?"
        description="Tell us where you are today and what you want to improve. We’ll discuss a practical path forward."
      />
    </>
  );
}

export default ApproachPage;
