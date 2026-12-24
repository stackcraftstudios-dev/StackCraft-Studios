import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import FaqDirectory from "../components/faq/FaqDirectory";
import CallToAction from "../components/CallToAction";
import { FAQS } from "../data/site";

export function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQs"
        title="Questions, answered."
        description="A few practical answers about working with StackCraft Studios, from existing brands to website improvements and content."
        variant="split"
        scene="story"
        aside={
          <div className="hm-stat-panel">
            <p className="hm-kicker">In this guide</p>
            <p className="hm-stat-value">{String(FAQS.length).padStart(2, "0")}</p>
            <p className="hm-stat-label">practical answers</p>
            <hr className="hm-panel-rule" />
            <Link to="/contact" className="hm-link">
              Ask a question
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        }
      />
      <FaqDirectory />
      <CallToAction
        eyebrow="FAQ next"
        title="Still have a question?"
        description="Send us the details and we’ll discuss what would work best for your business."
      />
    </>
  );
}

export default FaqPage;
