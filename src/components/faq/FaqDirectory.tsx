import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import SectionReveal from "../SectionReveal";
import FaqAccordion from "../FaqAccordion";
import { FAQS } from "../../data/site";
import { CONTACT_EMAIL, CONTACT_HREF } from "../../constants";

export function FaqDirectory() {
  return (
    <section
      aria-labelledby="faq-directory-title"
      className="hm-section"
    >
      <SectionReveal className="hm-section-inner hm-faq-layout">
        <div className="hm-faq-intro">
          <p className="hm-kicker">FAQ / 01</p>
          <h2 id="faq-directory-title" className="hm-display hm-display--small">
            A little clarity before we begin.
          </h2>
          <p className="hm-body">
            Practical answers about working with StackCraft Studios, from
            existing brands to website improvements and content.
          </p>
          <div className="hm-panel hm-contact-card">
            <p className="hm-kicker">Still curious?</p>
            <a href={CONTACT_HREF} className="hm-email-link">
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
        <div>
          <FaqAccordion items={FAQS} numbered />
          <Link to="/services" className="hm-link">
            Explore services
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </SectionReveal>
    </section>
  );
}

export default FaqDirectory;
