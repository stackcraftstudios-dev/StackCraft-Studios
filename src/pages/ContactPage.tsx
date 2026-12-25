import { ArrowUpRight, Check, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import SectionReveal from "../components/SectionReveal";
import CopyEmailButton from "../components/CopyEmailButton";
import ContactForm from "../components/ContactForm";
import { ProjectInquiryButton } from "../components/ProjectInquiry";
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
        scene="finale"
        aside={
          <div>
            <p className="hm-kicker">Direct email</p>
            <a href={CONTACT_HREF} className="hm-email-link">
              {CONTACT_EMAIL}
            </a>
            <CopyEmailButton />
            <p className="hm-body">
              Prefer to write directly? Use the address above or the copy button.
            </p>
          </div>
        }
      >
        <ProjectInquiryButton className="hm-btn">
          Start your inquiry
          <ArrowUpRight aria-hidden="true" />
        </ProjectInquiryButton>
      </PageHero>

      <section
        id="project-inquiry"
        aria-labelledby="contact-form-title"
        className="hm-section"
      >
        <SectionReveal className="hm-section-inner hm-contact-grid">
          <div className="hm-contact-intro">
            <Mail aria-hidden="true" className="hm-contact-icon" />
            <p className="hm-kicker">Project inquiry</p>
            <h2 id="contact-form-title" className="hm-display hm-display--small">
              Tell us what you’re building.
            </h2>
            <p className="hm-body">
              Share a few details about your business and project. We’ll use them
              to start a useful conversation about the right next step.
            </p>
            <p className="hm-body">
              Answer a few guided questions and we’ll email your project details
              to our team. You can go back to review your answers before sending.
            </p>
          </div>
          <div>
            <ContactForm />
          </div>
        </SectionReveal>
      </section>

      <section
        aria-labelledby="contact-checklist-title"
        className="hm-section hm-section--raised"
      >
        <SectionReveal className="hm-section-inner hm-standard-grid">
          <div>
            <p className="hm-kicker">Before you submit</p>
            <h2 id="contact-checklist-title" className="hm-display hm-display--small">
              A useful project brief
            </h2>
            <p className="hm-body">
              Share what you know about your project. We can discuss anything
              that needs clarification when we review your answers.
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

      <section
        aria-labelledby="next-steps-title"
        className="hm-section"
      >
        <SectionReveal className="hm-section-inner">
          <p className="hm-kicker">What happens next</p>
          <h2 id="next-steps-title" className="hm-display hm-display--small">
            A simple start, together.
          </h2>
          <ol className="hm-next-steps">
            {NEXT_STEPS.map((step, index) => (
              <li key={step} className="hm-next-step">
                <span className="hm-step-number" aria-hidden="true">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
          <Link to="/approach" className="hm-link">
            Explore our full approach
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </SectionReveal>
      </section>
    </>
  );
}

export default ContactPage;
