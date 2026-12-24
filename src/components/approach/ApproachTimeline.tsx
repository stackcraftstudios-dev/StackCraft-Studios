import { Check } from "lucide-react";
import SectionReveal from "../SectionReveal";
import {
  ACCESSIBILITY_FEATURES,
  PROCESS_STEPS,
  PROJECT_CHECKLIST,
} from "../../data/site";

export function ApproachTimeline() {
  return (
    <>
      <section
        aria-labelledby="process-title"
        className="hm-section"
      >
        <SectionReveal className="hm-section-inner">
          <div>
            <p className="hm-kicker">How we work</p>
            <h2 id="process-title" className="hm-display">
              Four steps. No unnecessary mystery.
            </h2>
          </div>
          <ol className="hm-timeline">
            {PROCESS_STEPS.map((step) => (
              <li key={step.number} className="hm-timeline-item">
                <span className="hm-timeline-number" aria-hidden="true">
                  {step.number}
                </span>
                <article className="hm-timeline-card">
                  <div className="hm-timeline-card__grid">
                    <div>
                      <p className="hm-kicker">Step {step.number}</p>
                      <h3>{step.title}</h3>
                    </div>
                    <div>
                      <p className="hm-body">{step.description}</p>
                      <ul className="hm-tag-list">
                        {step.outputs.map((output) => (
                          <li key={output} className="hm-tag">
                            {output}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </SectionReveal>
      </section>

      <section
        aria-labelledby="working-standard-title"
        className="hm-section hm-section--raised"
      >
        <SectionReveal className="hm-section-inner hm-standard-grid">
          <div>
            <p className="hm-kicker">Your input</p>
            <h2 id="working-standard-title" className="hm-display hm-display--small">
              What we need from you.
            </h2>
            <ul className="hm-check-list">
              {PROJECT_CHECKLIST.map((item) => (
                <li key={item}>
                  <Check aria-hidden="true" className="hm-check" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="hm-kicker">Our working standard</p>
            <h2 className="hm-display hm-display--small">
              Accessibility and performance are part of the brief.
            </h2>
            <p className="hm-body">
              We consider these details while shaping the experience, not as an
              afterthought before launch.
            </p>
            <ul className="hm-check-list">
              {ACCESSIBILITY_FEATURES.map((item) => (
                <li key={item}>
                  <Check aria-hidden="true" className="hm-check" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </SectionReveal>
      </section>
    </>
  );
}

export default ApproachTimeline;
