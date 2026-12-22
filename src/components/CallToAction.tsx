import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { CONTACT_HREF } from "../constants";
import SectionReveal from "./SectionReveal";

interface CallToActionProps {
  title?: string;
  description?: string;
  eyebrow?: string;
  tone?: "dark" | "light";
}

export function CallToAction({
  title = "Have a project in mind?",
  description = "Tell us what your business needs and we’ll start a conversation about the right next step.",
  eyebrow = "Next step",
  tone = "dark",
}: CallToActionProps) {
  const isLight = tone === "light";

  return (
    <section
      aria-labelledby="cta-title"
      className={`px-4 py-20 sm:px-6 sm:py-28 md:px-8 ${isLight ? "bg-primary" : "bg-black"}`}
    >
      <SectionReveal className="mx-auto max-w-6xl">
        <div
          className={`rounded-3xl px-6 py-12 sm:px-10 sm:py-16 md:px-16 ${
            isLight
              ? "border border-black/15 bg-black/5 text-black"
              : "border border-primary/15 bg-[#101010] text-primary"
          }`}
        >
          <p
            className={`mb-5 text-xs uppercase tracking-[0.24em] ${
              isLight ? "text-black/60" : "text-primary/80"
            }`}
          >
            {eyebrow}
          </p>
          <h2
            id="cta-title"
            className={`max-w-3xl text-3xl font-medium leading-tight sm:text-4xl md:text-5xl ${
              isLight ? "text-black" : "text-primary"
            }`}
          >
            {title}
          </h2>
          <p
            className={`mt-5 max-w-2xl text-sm leading-relaxed sm:text-base ${
              isLight ? "text-black/70" : "text-primary/80"
            }`}
          >
            {description}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/contact"
              className={`group inline-flex min-h-11 items-center gap-2 rounded-full py-2 pl-5 pr-3 text-sm font-medium ${
                isLight ? "bg-black text-primary" : "bg-primary text-black"
              }`}
            >
              Start a conversation
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:-translate-y-0"
              />
            </Link>
            <a
              href={CONTACT_HREF}
              className={`inline-flex min-h-11 items-center text-sm underline underline-offset-4 ${
                isLight
                  ? "text-black/70 decoration-black/40 hover:text-black"
                  : "text-primary/80 decoration-primary/40 hover:text-primary"
              }`}
            >
              Email us directly
            </a>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}

export default CallToAction;
