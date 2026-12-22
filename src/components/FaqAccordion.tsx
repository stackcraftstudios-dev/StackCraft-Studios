import { Plus } from "lucide-react";

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
  tone?: "dark" | "light";
  numbered?: boolean;
}

export function FaqAccordion({
  items,
  tone = "dark",
  numbered = false,
}: FaqAccordionProps) {
  const isLight = tone === "light";

  return (
    <div
      className={`divide-y border-y ${
        isLight
          ? "divide-black/15 border-black/15"
          : "divide-primary/15 border-primary/15"
      }`}
    >
      {items.map((faq, index) => (
        <details key={faq.question} className="group py-1">
          <summary
            className={`flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 rounded-md py-4 text-left text-base font-medium sm:text-lg ${
              isLight ? "text-black" : "text-primary"
            }`}
          >
            <span className="flex items-start gap-4">
              {numbered ? (
                <span
                  className={`mt-1 text-xs font-normal ${
                    isLight ? "text-black/70" : "text-primary/70"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              ) : null}
              <span>{faq.question}</span>
            </span>
            <Plus
              aria-hidden="true"
              className="h-5 w-5 shrink-0 transition-transform group-open:rotate-45 motion-reduce:transition-none"
            />
          </summary>
          <p
            className={`max-w-2xl pb-6 pl-0 pr-8 text-sm leading-relaxed sm:text-base ${
              numbered ? "sm:pl-8" : ""
            } ${
              isLight ? "text-black/70" : "text-primary/80"
            }`}
          >
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}

export default FaqAccordion;
