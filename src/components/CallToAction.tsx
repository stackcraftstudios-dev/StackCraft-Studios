import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { CONTACT_HREF } from "../constants";
import SectionReveal from "./SectionReveal";

interface CallToActionProps {
  title?: string;
  description?: string;
}

export function CallToAction({
  title = "Have a project in mind?",
  description = "Tell us what your business needs and we’ll start a conversation about the right next step.",
}: CallToActionProps) {
  return (
    <section
      aria-labelledby="cta-title"
      className="bg-black px-4 py-20 sm:px-6 sm:py-28 md:px-8"
    >
      <SectionReveal className="mx-auto max-w-6xl">
        <div className="rounded-3xl border border-primary/15 bg-[#101010] px-6 py-12 sm:px-10 sm:py-16 md:px-16">
          <p className="mb-5 text-xs uppercase tracking-[0.24em] text-primary/80">
            Next step
          </p>
          <h2
            id="cta-title"
            className="max-w-3xl text-3xl font-medium leading-tight text-primary sm:text-4xl md:text-5xl"
          >
            {title}
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-primary/80 sm:text-base">
            {description}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/contact"
              className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-primary pl-5 pr-3 py-2 text-sm font-medium text-black"
            >
              Start a conversation
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:-translate-y-0"
              />
            </Link>
            <a
              href={CONTACT_HREF}
              className="inline-flex min-h-11 items-center text-sm text-primary/80 underline decoration-primary/40 underline-offset-4 hover:text-primary"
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
