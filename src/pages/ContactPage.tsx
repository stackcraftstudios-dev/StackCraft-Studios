import { ArrowUpRight, Check, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import SectionReveal from "../components/SectionReveal";
import CopyEmailButton from "../components/CopyEmailButton";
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
      >
        <a
          href={CONTACT_HREF}
          className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-primary py-2 pl-5 pr-3 text-sm font-medium text-black"
        >
          Email StackCraft Studios
          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:-translate-y-0"
          />
        </a>
      </PageHero>

      <section
        aria-labelledby="contact-details-title"
        className="bg-black px-4 py-20 sm:px-6 sm:py-28 md:px-8"
      >
        <SectionReveal className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-2">
          <div className="rounded-3xl border border-primary/15 bg-[#101010] p-6 sm:p-8 md:p-10">
            <Mail aria-hidden="true" className="h-6 w-6 text-primary" />
            <h2
              id="contact-details-title"
              className="mt-8 text-2xl font-medium text-primary sm:text-3xl"
            >
              Email us
            </h2>
            <a
              href={CONTACT_HREF}
              className="mt-5 inline-flex min-h-11 max-w-full items-center break-all text-base text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary sm:text-lg"
            >
              {CONTACT_EMAIL}
            </a>
            <CopyEmailButton />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-primary/80">
              Use your own email app to send the inquiry. Nothing is sent until
              you review and send the message.
            </p>
          </div>

          <div className="rounded-3xl border border-primary/15 bg-[#101010] p-6 sm:p-8 md:p-10">
            <h2 className="text-2xl font-medium text-primary sm:text-3xl">
              A useful first email
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-primary/80 sm:text-base">
              Include as much as you can. If something is missing, that’s okay—
              we can discuss it together.
            </p>
            <ul className="mt-7 space-y-4">
              {PROJECT_CHECKLIST.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border-b border-primary/10 pb-4 text-sm leading-relaxed text-primary/80 last:border-0"
                >
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </SectionReveal>
      </section>

      <section
        aria-labelledby="next-steps-title"
        className="border-t border-primary/10 bg-[#101010] px-4 py-20 sm:px-6 sm:py-28 md:px-8"
      >
        <SectionReveal className="mx-auto max-w-4xl">
          <p className="mb-4 text-xs uppercase tracking-[0.24em] text-primary/80">
            What happens next
          </p>
          <h2
            id="next-steps-title"
            className="text-3xl font-medium text-primary sm:text-4xl"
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
