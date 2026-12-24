import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import SectionReveal from "../SectionReveal";
import FaqAccordion from "../FaqAccordion";
import { TEXT_CARDS } from "../features/data";
import { FAQS } from "../../data/site";

export function ServiceMenu() {
  return (
    <>
      <section
        aria-labelledby="service-menu-title"
        className="hm-section"
      >
        <SectionReveal className="hm-section-inner">
          <div className="hm-section-head">
            <div>
              <p className="hm-kicker">Service menu</p>
              <h2 id="service-menu-title" className="hm-display">
                Choose a starting point.
              </h2>
            </div>
            <p className="hm-body">
              Every engagement is scoped around what your business actually
              needs. These services can be combined into one cohesive project.
            </p>
          </div>
          <div className="hm-service-list">
            {TEXT_CARDS.map((card) => (
              <article
                key={card.slug}
                id={card.slug}
                aria-labelledby={`${card.slug}-title`}
                className="hm-service-card"
              >
                <div className="hm-service-card__grid">
                  <div className="hm-service-card__main">
                    <span className="hm-number">{card.number}</span>
                    <h3 id={`${card.slug}-title`}>{card.title}</h3>
                    <p className="hm-body">{card.description}</p>
                    <p className="hm-body">
                      <strong>Best for:</strong> {card.bestFor}
                    </p>
                  </div>
                  <div className="hm-service-card__details">
                    <p className="hm-kicker">Typical deliverables</p>
                    <ul className="hm-check-list">
                      {card.items.map((item) => (
                        <li key={item}>
                          <Check aria-hidden="true" className="hm-check" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <Link to="/contact" className="hm-link">
                      Discuss {card.title.replace(".", "")}
                      <ArrowUpRight aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </SectionReveal>
      </section>

      <section
        aria-labelledby="services-faq-title"
        className="hm-section hm-section--raised"
      >
        <SectionReveal className="hm-section-inner hm-faq-compact">
          <p className="hm-kicker">Good to know</p>
          <h2 id="services-faq-title" className="hm-display hm-display--small">
            Frequently asked questions.
          </h2>
          <div className="hm-service-faq">
            <FaqAccordion items={FAQS} />
          </div>
          <Link to="/faq" className="hm-link">
            Read all FAQs
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </SectionReveal>
      </section>
    </>
  );
}

export default ServiceMenu;
