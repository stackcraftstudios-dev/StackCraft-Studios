import { ArrowUpRight } from "lucide-react";
import { ProjectInquiryButton } from "../components/ProjectInquiry";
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
        scene="night"
      >
        <ProjectInquiryButton className="hm-btn">
          Discuss a project
          <ArrowUpRight aria-hidden="true" />
        </ProjectInquiryButton>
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
