import { ArrowUpRight, Check, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import SectionReveal from "../components/SectionReveal";
import CopyEmailButton from "../components/CopyEmailButton";
import ContactForm from "../components/ContactForm";
import { CONTACT_EMAIL, CONTACT_HREF } from "../constants";
import { PROJECT_CHECKLIST } from "../data/site";

const NEXT_STEPS = [
  "You share your goals and the details you have.",
  "We discuss the business, audience, and possible scope.",
  "You and StackCraft Studios agree on the next steps.",
];

export function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s build something useful."
        description="Tell us about your business, your audience, and what you want the website to do. We’ll start a conversation from there."
        variant="split"
        tone="light"
        aside={
          <div className="rounded-3xl bg-black p-6 text-primary sm:p-8">
            <p className="text-xs uppercase tracking-[0.24em] text-primary/80">
              Direct email
            </p>
            <a
              href={CONTACT_HREF}
              className="mt-5 inline-flex min-h-11 max-w-full items-center break-all text-sm underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
            >
              {CONTACT_EMAIL}
            </a>
            <CopyEmailButton />
            <p className="mt-4 text-xs leading-relaxed text-primary/70">
              Nothing is sent until you review and send your message.
            </p>
          </div>
        }
      >
        <Link
          to="/contact#project-inquiry"
          className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-black py-2 pl-5 pr-3 text-sm font-medium text-primary"
        >
          Start your inquiry
          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:-translate-y-0"
          />
        </Link>
      </PageHero>

      <section
        id="project-inquiry"
        aria-labelledby="contact-form-title"
        className="scroll-mt-28 bg-black px-4 py-20 sm:px-6 sm:py-28 md:px-8"
      >
        <SectionReveal className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Mail aria-hidden="true" className="h-6 w-6 text-primary" />
            <p className="mt-8 text-xs uppercase tracking-[0.24em] text-primary/80">
              Project inquiry
            </p>
            <h2
              id="contact-form-title"
              className="mt-5 text-3xl font-medium leading-tight text-primary sm:text-4xl md:text-5xl"
            >
              Tell us what you’re building.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-primary/80 sm:text-base">
              Share a few details about your business and project. We’ll use them
              to start a useful conversation about the right next step.
            </p>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-primary/70">
              Prefer email? Use the address above or the copy button. The form
              prepares a draft for you to review.
            </p>
          </div>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </SectionReveal>
      </section>

      <section
        aria-labelledby="contact-checklist-title"
        className="bg-primary px-4 py-20 text-black sm:px-6 sm:py-28 md:px-8"
      >
        <SectionReveal className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-black/60">
              Before you send
            </p>
            <h2
              id="contact-checklist-title"
              className="mt-5 text-3xl font-medium text-black sm:text-4xl"
            >
              A useful first email
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-black/70 sm:text-base">
              Include as much as you can. If something is missing, that’s okay—
              we can discuss it together.
            </p>
          </div>
          <ul className="space-y-4">
            {PROJECT_CHECKLIST.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 border-b border-black/15 pb-4 text-sm leading-relaxed text-black/70 last:border-0"
              >
                <Check
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-black"
                />
                {item}
              </li>
            ))}
          </ul>
        </SectionReveal>
      </section>

      <section
        aria-labelledby="next-steps-title"
        className="bg-[#101010] px-4 py-20 sm:px-6 sm:py-28 md:px-8"
      >
        <SectionReveal className="mx-auto max-w-4xl">
          <p className="text-xs uppercase tracking-[0.24em] text-primary/80">
            What happens next
          </p>
          <h2
            id="next-steps-title"
            className="mt-5 text-3xl font-medium text-primary sm:text-4xl"
          >
            A simple start, together.
          </h2>
          <ol className="mt-8 space-y-4">
            {NEXT_STEPS.map((step, index) => (
              <li
                key={step}
                className="flex items-start gap-4 rounded-2xl border border-primary/10 bg-black p-5 text-sm leading-relaxed text-primary/80 sm:text-base"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-black">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
          <Link
            to="/approach"
            className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
          >
            Explore our full approach
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </SectionReveal>
      </section>
    </>
  );
}

export default ContactPage;
