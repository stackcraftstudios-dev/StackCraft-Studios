import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { ProjectInquiryButton } from "./ProjectInquiry";
import { CONTACT_HREF } from "../constants";
import { HOLLOWMERE_ASSETS } from "../data/hollowmere";
import SectionReveal from "./SectionReveal";

interface CallToActionProps {
  title?: string;
  description?: string;
  eyebrow?: string;
  /** Retained for compatibility with existing route call sites. */
  tone?: "dark" | "light";
}

export function CallToAction({
  title = "Have a project in mind?",
  description = "Tell us what your business needs and we’ll start a conversation about the right next step.",
  eyebrow = "Next step",
}: CallToActionProps) {
  const artStyle = {
    "--cta-image": `url('${HOLLOWMERE_ASSETS.finale}')`,
  } as CSSProperties;

  return (
    <section
      aria-labelledby="cta-title"
      className="hm-cta"
      style={artStyle}
    >
      <div className="hm-cta__art" aria-hidden="true" />
      <SectionReveal className="hm-cta__inner">
        <div className="hm-cta__card">
          <p className="hm-kicker">{eyebrow}</p>
          <h2 id="cta-title" className="hm-display">
            {title}
          </h2>
          <p className="hm-body">{description}</p>
          <div className="hm-page-actions">
            <ProjectInquiryButton className="hm-btn">
              Start a conversation
              <ArrowUpRight aria-hidden="true" />
            </ProjectInquiryButton>
            <a href={CONTACT_HREF} className="hm-link">
              Email us directly
            </a>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}

export default CallToAction;
