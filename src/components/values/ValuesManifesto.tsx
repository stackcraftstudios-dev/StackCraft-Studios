import { Check } from "lucide-react";
import SectionReveal from "../SectionReveal";
import { ACCESSIBILITY_FEATURES } from "../../data/site";
import { STUDIO_VALUES } from "../../data/values";

export function ValuesManifesto() {
  return (
    <>
      <section
        aria-labelledby="values-list-title"
        className="hm-section"
      >
        <SectionReveal className="hm-section-inner">
          <div className="hm-section-head">
            <div>
              <p className="hm-kicker">The StackCraft difference</p>
              <h2 id="values-list-title" className="hm-display">
                Built around your business, not a template.
              </h2>
            </div>
            <div>
              <p className="hm-stat-value" aria-hidden="true">03</p>
              <p className="hm-body">principles we return to</p>
            </div>
          </div>
          <div className="hm-value-list">
            {STUDIO_VALUES.map((value) => (
              <article key={value.number} className="hm-value-item">
                <span className="hm-number">{value.number}</span>
                <h3>{value.title}</h3>
                <p className="hm-body">{value.description}</p>
              </article>
            ))}
          </div>
        </SectionReveal>
      </section>

      <section
        aria-labelledby="values-standard-title"
        className="hm-section hm-section--raised"
      >
        <SectionReveal className="hm-section-inner hm-standard-grid">
          <div>
            <p className="hm-kicker">Our working standard</p>
            <h2 id="values-standard-title" className="hm-display hm-display--small">
              Accessible from the start.
            </h2>
            <p className="hm-body">
              These are not afterthoughts. They are part of how we shape the
              experience.
            </p>
          </div>
          <ul className="hm-check-list">
            {ACCESSIBILITY_FEATURES.map((item) => (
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

export default ValuesManifesto;
