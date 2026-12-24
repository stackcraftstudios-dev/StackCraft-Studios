import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import SectionReveal from "../SectionReveal";
import TeamPortraitPreview from "./TeamPortraitPreview";
import {
  ABOUT_BODY_TEXT,
  ABOUT_SECONDARY_TEXT,
  FOUNDER_STORY,
  STORY_PRINCIPLES,
  TEAM_MEMBERS,
} from "./data";
import { STUDIO_TEAM_SIZE } from "../../constants";

export function AboutPageContent() {
  return (
    <>
      <section
        aria-labelledby="studio-story-title"
        className="hm-section"
      >
        <SectionReveal className="hm-section-inner hm-about-intro">
          <div className="hm-about-copy">
            <p className="hm-kicker">The studio</p>
            <h2 id="studio-story-title" className="hm-display">
              Two co-founders.{" "}
              <span className="hm-serif">A team with momentum.</span>
            </h2>
            <p className="hm-body">{ABOUT_BODY_TEXT}</p>
            <p className="hm-body">{ABOUT_SECONDARY_TEXT}</p>
            <Link to="/approach" className="hm-link">
              See how we work
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
          <div className="hm-panel hm-stat-panel">
            <p className="hm-kicker">The short version</p>
            <p className="hm-stat-value">{STUDIO_TEAM_SIZE}</p>
            <p className="hm-stat-label">people behind the work</p>
            <hr className="hm-panel-rule" />
            <p className="hm-panel-title">Aakif + Hamza</p>
            <p className="hm-panel-copy">
              Co-founders · 5+ years of professional experience
            </p>
          </div>
        </SectionReveal>
      </section>

      <section
        aria-labelledby="about-team-title"
        className="hm-section hm-section--raised"
      >
        <SectionReveal className="hm-section-inner">
          <div className="hm-team-header">
            <div>
              <p className="hm-kicker">The co-founders</p>
              <h2 id="about-team-title" className="hm-display hm-display--small">
                Two founders. One bold team.
              </h2>
            </div>
            <p className="hm-team-meta">
              Aakif + Hamza · {STUDIO_TEAM_SIZE} team members
            </p>
          </div>
          <div className="hm-portrait-grid">
            {TEAM_MEMBERS.map((member, index) => (
              <TeamPortraitPreview
                key={member.name}
                member={member}
                index={index}
                headingLevel="h3"
              />
            ))}
          </div>
        </SectionReveal>
      </section>

      <section
        aria-labelledby="founder-story-title"
        className="hm-section"
      >
        <SectionReveal className="hm-section-inner hm-chapter-grid">
          <div>
            <p className="hm-kicker">Our story, in chapters</p>
            <h2 id="founder-story-title" className="hm-display hm-display--small">
              Two founders set the direction.{" "}
              <span className="hm-serif">
                A team of {STUDIO_TEAM_SIZE} brings it to life.
              </span>
            </h2>
            <p className="hm-body">
              A bigger team. A bolder story. The same obsession with doing
              the work well.
            </p>
          </div>
          <ol className="hm-chapter-list">
            {FOUNDER_STORY.map((chapter) => (
              <li key={chapter.number} className="hm-chapter">
                <span className="hm-chapter-number">{chapter.number}</span>
                <div>
                  <h3>{chapter.title}</h3>
                  <p>{chapter.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </SectionReveal>
      </section>

      <section
        aria-labelledby="about-principles-title"
        className="hm-section hm-section--glow"
      >
        <SectionReveal className="hm-section-inner">
          <div>
            <p className="hm-kicker">How we think</p>
            <h2 id="about-principles-title" className="hm-display">
              Principles behind the work.
            </h2>
          </div>
          <ol className="hm-principle-grid">
            {STORY_PRINCIPLES.map((principle) => (
              <li key={principle.number} className="hm-principle">
                <span className="hm-number">{principle.number}</span>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </li>
            ))}
          </ol>
        </SectionReveal>
      </section>
    </>
  );
}

export default AboutPageContent;
