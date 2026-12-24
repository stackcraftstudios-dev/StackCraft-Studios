import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import SectionReveal from "../SectionReveal";
import { TEXT_CARDS } from "../features/data";
import { PROJECT_CHECKLIST } from "../../data/site";

export function WorkIndex() {
  return (
    <>
      <section
        aria-labelledby="work-index-title"
        className="hm-section hm-section--raised"
      >
        <SectionReveal className="hm-section-inner">
          <div className="hm-section-head">
            <div>
              <p className="hm-kicker">Project index</p>
              <h2 id="work-index-title" className="hm-display">
                Capabilities, in context.
              </h2>
            </div>
            <p className="hm-body">
              Choose a direction, then tell us what your business needs. We’ll
              shape the final scope around the goal.
            </p>
          </div>
          <div className="hm-work-list">
            {TEXT_CARDS.map((card) => (
              <article key={card.slug} className="hm-work-item">
                <span className="hm-number">{card.number}</span>
                <div>
                  <h3>{card.title}</h3>
                  <p className="hm-body">{card.description}</p>
                </div>
                <div>
                  <p className="hm-body">
                    <strong>Best for:</strong> {card.bestFor}
                  </p>
                  <ul className="hm-tag-list">
                    {card.items.map((item) => (
                      <li key={item} className="hm-tag">
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link to={`/services#${card.slug}`} className="hm-link">
                    Explore this service
                    <ArrowUpRight aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </SectionReveal>
      </section>

      <section
        aria-labelledby="first-conversation-title"
        className="hm-section"
      >
        <SectionReveal className="hm-section-inner hm-standard-grid">
          <div>
            <p className="hm-kicker">Before we begin</p>
            <h2 id="first-conversation-title" className="hm-display hm-display--small">
              Bring the goal, not a finished brief.
            </h2>
            <p className="hm-body">
              You do not need a complete brief. A clear goal and a few details
              are enough to start.
            </p>
          </div>
          <ul className="hm-check-list">
            {PROJECT_CHECKLIST.map((item) => (
              <li key={item}>
                <Check aria-hidden="true" className="hm-check" />
                {item}
              </li>
            ))}
          </ul>
        </SectionReveal>
      </section>
    </>
  );
}

export default WorkIndex;
