import { Plus } from "lucide-react";

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
  /** Retained for compatibility with older compositions. */
  tone?: "dark" | "light";
  numbered?: boolean;
}

export function FaqAccordion({
  items,
  numbered = false,
}: FaqAccordionProps) {
  return (
    <div className="hm-accordion">
      {items.map((faq, index) => (
        <details key={faq.question} className="hm-accordion__item">
          <summary className="hm-accordion__summary">
            <span className="hm-accordion__question">
              {numbered ? (
                <span className="hm-accordion__number">
                  {String(index + 1).padStart(2, "0")}
                </span>
              ) : null}
              <span>{faq.question}</span>
            </span>
            <Plus aria-hidden="true" className="hm-accordion__plus" />
          </summary>
          <p
            className={`hm-accordion__answer ${numbered ? "" : "hm-accordion__answer--plain"}`}
          >
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}

export default FaqAccordion;
