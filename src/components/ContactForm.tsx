import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { CONTACT_EMAIL } from "../constants";
import {
  isSupabaseConfigured,
  submitContactInquiry,
  type ContactInquiry,
} from "../lib/supabase";

const inputClassName = "hm-input";

type FormStatus = "idle" | "draft" | "sending" | "sent" | "fallback";

function getInquiry(data: FormData): ContactInquiry {
  return {
    name: String(data.get("name") ?? "").trim(),
    email: String(data.get("email") ?? "").trim(),
    business: String(data.get("business") ?? "").trim(),
    service: String(data.get("service") ?? "").trim(),
    message: String(data.get("message") ?? "").trim(),
  };
}

function getEmailDraft(inquiry: ContactInquiry) {
  const subject = encodeURIComponent(`Project inquiry from ${inquiry.name}`);
  const body = encodeURIComponent(
    [
      `Name: ${inquiry.name}`,
      `Email: ${inquiry.email}`,
      inquiry.business ? `Business: ${inquiry.business}` : "",
      inquiry.service ? `Service: ${inquiry.service}` : "",
      "",
      inquiry.message,
    ]
      .filter(Boolean)
      .join("\n"),
  );
  return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
}

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [error, setError] = useState("");
  const [draftHref, setDraftHref] = useState("");

  const openEmailDraft = (inquiry: ContactInquiry) => {
    const href = getEmailDraft(inquiry);
    setDraftHref(href);
    try {
      setError("");
      setStatus("draft");
      window.location.assign(href);
    } catch {
      setStatus("fallback");
      setError("We couldn’t open your email app. Use the email draft link instead.");
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const inquiry = getInquiry(new FormData(form));

    if (!inquiry.name || !inquiry.email || !inquiry.message) {
      setError("Please complete your name, email, and project details.");
      form.reportValidity();
      return;
    }

    // Keep the original, useful behaviour when no Supabase project is connected.
    if (!isSupabaseConfigured) {
      openEmailDraft(inquiry);
      return;
    }

    setError("");
    setStatus("sending");
    try {
      const saved = await submitContactInquiry(inquiry);
      if (!saved) {
        openEmailDraft(inquiry);
        return;
      }
      form.reset();
      setStatus("sent");
    } catch {
      // Never discard the visitor's work if the network or database is unavailable.
      setDraftHref(getEmailDraft(inquiry));
      setStatus("fallback");
      setError(
        "We couldn’t save your inquiry just now. Your details are still here—use the email draft link to send them.",
      );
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
            maxLength={120}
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
            maxLength={320}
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
            maxLength={160}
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
            maxLength={5000}
            required
          />
        </label>
      </div>
      <div className="hm-form-actions">
        <button type="submit" className="hm-btn" disabled={status === "sending"}>
          {status === "sending"
            ? "Sending inquiry…"
            : isSupabaseConfigured
              ? "Send inquiry"
              : "Create email draft"}
          <ArrowUpRight aria-hidden="true" />
        </button>
        <span className="hm-form-note">Required fields are marked *</span>
      </div>
      <p id="contact-form-note" className="hm-form-note">
        {isSupabaseConfigured
          ? "Send your project details directly to our team, or use the email fallback if you prefer."
          : "This opens your email app with a pre-filled draft. Nothing is sent automatically—review the message and press send in your email app."}
      </p>
      <div aria-live="polite" className="hm-form-status">
        {status === "draft" ? (
          <p>
            Your email draft should be open now. If it didn’t open, use the email
            link on this page.
          </p>
        ) : null}
        {status === "sent" ? (
          <p>Thank you—your project inquiry has been received.</p>
        ) : null}
        {(status === "draft" || status === "fallback") && draftHref ? (
          <p>
            <a className="hm-form-fallback" href={draftHref}>
              Open your pre-filled email draft
            </a>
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
