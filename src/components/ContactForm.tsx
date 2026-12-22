import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { CONTACT_EMAIL } from "../constants";

const inputClassName =
  "mt-2 min-h-12 w-full rounded-xl border border-primary/20 bg-black/40 px-4 py-3 text-sm text-primary placeholder:text-primary/70 focus:border-primary";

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
      className="rounded-3xl border border-primary/15 bg-[#101010] p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium text-primary">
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
        <label className="text-sm font-medium text-primary">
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
        <label className="text-sm font-medium text-primary">
          Business name <span className="font-normal text-primary/80">(optional)</span>
          <input
            className={inputClassName}
            type="text"
            name="business"
            autoComplete="organization"
            placeholder="Your business"
          />
        </label>
        <label className="text-sm font-medium text-primary">
          Service <span className="font-normal text-primary/80">(optional)</span>
          <select className={inputClassName} name="service" defaultValue="">
            <option value="">Select a service</option>
            <option value="Business website">Business website</option>
            <option value="Brand & UI/UX design">Brand & UI/UX design</option>
            <option value="Development & growth">Development & growth</option>
            <option value="Something else">Something else</option>
          </select>
        </label>
      </div>
      <label className="mt-5 block text-sm font-medium text-primary">
        Tell us about your project <span aria-hidden="true">*</span>
        <textarea
          className={`${inputClassName} min-h-36 resize-y`}
          name="message"
          rows={5}
          placeholder="What does your business do, and what would you like the website to achieve?"
          required
        />
      </label>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-primary py-3 pl-5 pr-4 text-sm font-medium text-black"
        >
          Create email draft
          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:-translate-y-0"
          />
        </button>
        <span className="text-xs text-primary/80">Required fields are marked *</span>
      </div>
      <p
        id="contact-form-note"
        className="mt-5 text-xs leading-relaxed text-primary/80"
      >
        This opens your email app with a pre-filled draft. Nothing is sent
        automatically—review the message and press send in your email app.
      </p>
      <div aria-live="polite" className="mt-3 text-xs leading-relaxed">
        {status === "draft" ? (
          <p className="text-primary">
            Your email draft should be open now. If it didn’t open, use the email
            link on this page.
          </p>
        ) : null}
        {error ? (
          <p role="alert" className="text-primary">
            {error}
          </p>
        ) : null}
      </div>
    </form>
  );
}

export default ContactForm;
