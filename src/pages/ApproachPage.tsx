import { ArrowUpRight } from "lucide-react";
import { ProjectInquiryButton } from "../components/ProjectInquiry";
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
        scene="night"
        aside={
          <nav aria-label="Process index" className="hm-side-index">
            <p className="hm-kicker">Process index</p>
            <ol>
              {PROCESS_STEPS.map((step) => (
                <li key={step.number}>
                  <span className="hm-side-index-number">{step.number}</span>
                  <span>{step.title}</span>
                </li>
              ))}
            </ol>
          </nav>
        }
      >
        <ProjectInquiryButton className="hm-btn">
          Start the conversation
          <ArrowUpRight aria-hidden="true" />
        </ProjectInquiryButton>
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
