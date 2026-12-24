import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { CONTACT_EMAIL } from "../constants";

const inputClassName = "hm-input";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "draft">("idle");
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const business = String(data.get("business") ?? "").trim();
    const service = String(data.get("service") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setError("Please complete your name, email, and project details.");
      form.reportValidity();
      return;
    }

    const subject = encodeURIComponent(`Project inquiry from ${name}`);
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Email: ${email}`,
        business ? `Business: ${business}` : "",
        service ? `Service: ${service}` : "",
        "",
        message,
      ]
        .filter(Boolean)
        .join("\n"),
    );

    try {
      setError("");
      setStatus("draft");
      window.location.assign(
        `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`,
      );
    } catch {
      setStatus("idle");
      setError("We couldn’t open your email app. Please use the email link instead.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Project inquiry form"
      aria-describedby="contact-form-note"
      className="hm-form"
    >
      <div className="hm-form-grid">
        <label className="hm-field">
          Your name <span aria-hidden="true">*</span>
          <input
            className={inputClassName}
            type="text"
            name="name"
            autoComplete="name"
            placeholder="Your name"
            required
          />
        </label>
        <label className="hm-field">
          Email address <span aria-hidden="true">*</span>
          <input
            className={inputClassName}
            type="email"
            name="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@business.com"
            required
          />
        </label>
        <label className="hm-field">
          Business name <span className="hm-field-optional">(optional)</span>
          <input
            className={inputClassName}
            type="text"
            name="business"
            autoComplete="organization"
            placeholder="Your business"
          />
        </label>
        <label className="hm-field">
          Service <span className="hm-field-optional">(optional)</span>
          <select className={inputClassName} name="service" defaultValue="">
            <option value="">Select a service</option>
            <option value="Business website">Business website</option>
            <option value="Brand & UI/UX design">Brand & UI/UX design</option>
            <option value="Development & growth">Development & growth</option>
            <option value="Something else">Something else</option>
          </select>
        </label>
        <label className="hm-field hm-field--full">
          Tell us about your project <span aria-hidden="true">*</span>
          <textarea
            className={inputClassName}
            name="message"
            rows={5}
            placeholder="What does your business do, and what would you like the website to achieve?"
            required
          />
        </label>
      </div>
      <div className="hm-form-actions">
        <button type="submit" className="hm-btn">
          Create email draft
          <ArrowUpRight aria-hidden="true" />
        </button>
        <span className="hm-form-note">Required fields are marked *</span>
      </div>
      <p id="contact-form-note" className="hm-form-note">
        This opens your email app with a pre-filled draft. Nothing is sent
        automatically—review the message and press send in your email app.
      </p>
      <div aria-live="polite" className="hm-form-status">
        {status === "draft" ? (
          <p>
            Your email draft should be open now. If it didn’t open, use the email
            link on this page.
          </p>
        ) : null}
        {error ? (
          <p role="alert">{error}</p>
        ) : null}
      </div>
    </form>
  );
}

export default ContactForm;
