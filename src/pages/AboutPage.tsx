import { ArrowUpRight } from "lucide-react";
import { ProjectInquiryButton } from "../components/ProjectInquiry";
import PageHero from "../components/PageHero";
import AboutPageContent from "../components/about/AboutPageContent";
import CallToAction from "../components/CallToAction";
import { STUDIO_TEAM_SIZE } from "../constants";

export function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About StackCraft Studios"
        title="Two co-founders. One bold team."
        description={`Meet Aakif and Hamza, the co-founders leading a ${STUDIO_TEAM_SIZE}-member StackCraft Studios team built around thoughtful web design and reliable development.`}
        variant="editorial"
        scene="story"
        aside={
          <div className="hm-stat-panel">
            <p className="hm-kicker">Studio snapshot</p>
            <p className="hm-stat-value">{STUDIO_TEAM_SIZE}</p>
            <p className="hm-stat-label">people behind the work</p>
            <hr className="hm-panel-rule" />
            <p className="hm-panel-title">Aakif + Hamza</p>
            <p className="hm-panel-copy">
              Co-founders · 5+ years of professional experience
            </p>
          </div>
        }
      >
        <ProjectInquiryButton className="hm-btn">
          Start a conversation
          <ArrowUpRight aria-hidden="true" />
        </ProjectInquiryButton>
      </PageHero>
      <AboutPageContent />
      <CallToAction
        eyebrow="About next"
        title="Let’s make something together."
        description="Tell us about your business and we’ll discuss how we can help."
      />
    </>
  );
}

export default AboutPage;
