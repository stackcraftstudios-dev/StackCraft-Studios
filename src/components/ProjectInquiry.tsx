import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import { ArrowLeft, ArrowRight, Check, X } from "lucide-react";
import { CONTACT_EMAIL, FORMSPREE_ENDPOINT } from "../constants";
import "./ProjectInquiry.css";

type InquiryAnswers = {
  websiteType: string;
  business: string;
  goal: string;
  services: string;
  budget: string;
  timeline: string;
  name: string;
  email: string;
  message: string;
};

type StepKey = keyof InquiryAnswers;
type FieldKind = "options" | "text" | "email" | "textarea";
type FormStatus = "idle" | "sending" | "sent" | "error";

type InquiryStep = {
  key: StepKey;
  question: string;
  description?: string;
  kind: FieldKind;
  options?: readonly string[];
  required: boolean;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: "email";
  maxLength?: number;
};

const EMPTY_ANSWERS: InquiryAnswers = {
  websiteType: "",
  business: "",
  goal: "",
  services: "",
  budget: "",
  timeline: "",
  name: "",
  email: "",
  message: "",
};

const STEPS: readonly InquiryStep[] = [
  {
    key: "websiteType",
    question: "What type of website would you like to build?",
    kind: "options",
    required: true,
    options: [
      "Business website",
      "Portfolio",
      "Online store",
      "Landing page",
      "Web application",
      "Something else",
    ],
  },
  {
    key: "business",
    question: "What’s your business or project name?",
    description: "You can use your brand name or a working title.",
    kind: "text",
    required: true,
    placeholder: "Your business or project",
    autoComplete: "organization",
    maxLength: 160,
  },
  {
    key: "goal",
    question: "What would you like the website to achieve?",
    kind: "textarea",
    required: true,
    placeholder: "For example: generate enquiries, showcase our work, or sell products.",
    maxLength: 2000,
  },
  {
    key: "services",
    question: "What do you need from our team?",
    kind: "options",
    required: true,
    options: [
      "Design and development",
      "Design only",
      "Development only",
      "Not sure yet",
    ],
  },
  {
    key: "budget",
    question: "What budget range do you have in mind?",
    kind: "options",
    required: true,
    options: [
      "Under $500",
      "$500–$1,000",
      "$1,000–$3,000",
      "$3,000+",
      "Not sure yet",
    ],
  },
  {
    key: "timeline",
    question: "When would you like to launch?",
    kind: "options",
    required: true,
    options: [
      "As soon as possible",
      "Within 1–2 months",
      "Within 3–6 months",
      "I’m still exploring",
    ],
  },
  {
    key: "name",
    question: "What’s your name?",
    kind: "text",
    required: true,
    placeholder: "Your name",
    autoComplete: "name",
    maxLength: 120,
  },
  {
    key: "email",
    question: "What’s your email address?",
    kind: "email",
    required: true,
    placeholder: "you@business.com",
    autoComplete: "email",
    inputMode: "email",
    maxLength: 320,
  },
  {
    key: "message",
    question: "Anything else we should know?",
    description: "Share references, features, deadlines, or anything important.",
    kind: "textarea",
    required: true,
    placeholder: "Tell us a little more…",
    maxLength: 5000,
  },
];

function getEmailDraft(answers: InquiryAnswers) {
  const details = STEPS.map((step) => {
    const value = answers[step.key].trim();
    return value ? `${step.question}\n${value}` : "";
  })
    .filter(Boolean)
    .join("\n\n");
  const subject = `New project inquiry from ${answers.name || "website visitor"}`;
  const body = `New project inquiry from the StackCraft Studios website\n\n${details}`;

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function isStepValid(step: InquiryStep, answers: InquiryAnswers) {
  const value = answers[step.key].trim();
  if (!value) return false;
  if (step.kind === "email") {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }
  return true;
}

type ProjectInquiryFormProps = {
  idPrefix: string;
  className?: string;
  onCancel?: () => void;
};

export function ProjectInquiryForm({
  idPrefix,
  className = "",
  onCancel,
}: ProjectInquiryFormProps) {
  const [answers, setAnswers] = useState<InquiryAnswers>({ ...EMPTY_ANSWERS });
  const [stepIndex, setStepIndex] = useState(0);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [error, setError] = useState("");
  const [draftHref, setDraftHref] = useState("");
  const questionRef = useRef<HTMLHeadingElement>(null);
  const previousStepRef = useRef(0);
  const sendingRef = useRef(false);
  const step = STEPS[stepIndex];
  const isLastStep = stepIndex === STEPS.length - 1;
  const fieldId = `${idPrefix}-${step.key}`;
  const questionId = `${fieldId}-question`;
  const errorId = `${fieldId}-error`;

  useEffect(() => {
    if (previousStepRef.current !== stepIndex) {
      questionRef.current?.focus();
      previousStepRef.current = stepIndex;
    }
  }, [stepIndex]);

  const updateAnswer = (key: StepKey, value: string) => {
    setAnswers((current) => ({ ...current, [key]: value }));
    if (status === "error") {
      setStatus("idle");
      setDraftHref("");
    }
    setError("");
  };

  const goBack = () => {
    setStepIndex((current) => Math.max(0, current - 1));
    setError("");
    if (status === "error") {
      setStatus("idle");
      setDraftHref("");
    }
  };

  const resetForm = () => {
    setAnswers({ ...EMPTY_ANSWERS });
    setStepIndex(0);
    previousStepRef.current = 0;
    setStatus("idle");
    setError("");
    setDraftHref("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sendingRef.current) return;

    if (!isStepValid(step, answers)) {
      setError(
        step.kind === "email"
          ? `Please enter a valid email address before ${isLastStep ? "sending" : "continuing"}.`
          : `Please provide an answer before ${isLastStep ? "sending" : "continuing"}.`,
      );
      questionRef.current?.focus();
      return;
    }

    if (!isLastStep) {
      setError("");
      setStepIndex((current) => current + 1);
      return;
    }

    sendingRef.current = true;
    setStatus("sending");
    setError("");

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          website_type: answers.websiteType,
          business_or_project: answers.business,
          project_goal: answers.goal,
          services_needed: answers.services,
          budget_range: answers.budget,
          launch_timeline: answers.timeline,
          name: answers.name,
          email: answers.email,
          additional_details: answers.message,
          source: "StackCraft Studios website",
          _subject: `New project inquiry from ${answers.name}`,
          _replyto: answers.email,
        }),
      });
      const result = (await response.json().catch(() => null)) as {
        ok?: boolean;
      } | null;

      if (!response.ok || result?.ok === false) {
        throw new Error("The inquiry was not accepted");
      }

      setStatus("sent");
      setDraftHref("");
    } catch {
      setStatus("error");
      setDraftHref(getEmailDraft(answers));
      setError(
        "We couldn’t send your inquiry automatically. Your answers are still here—please try again or use the email link below.",
      );
    } finally {
      sendingRef.current = false;
    }
  };

  const renderField = () => {
    const describedBy = error ? errorId : undefined;

    if (step.kind === "options") {
      return (
        <fieldset
          className="pi-fieldset"
          aria-labelledby={questionId}
          aria-describedby={describedBy}
        >
          <legend className="pi-sr-only">{step.question}</legend>
          <div className="pi-options">
            {step.options?.map((option) => {
              const selected = answers[step.key] === option;
              return (
                <label
                  className={`pi-option ${selected ? "is-selected" : ""}`}
                  key={option}
                >
                  <input
                    type="radio"
                    name={fieldId}
                    value={option}
                    checked={selected}
                    required={step.required}
                    onChange={() => updateAnswer(step.key, option)}
                  />
                  <span className="pi-option-mark" aria-hidden="true">
                    {selected ? <Check /> : null}
                  </span>
                  <span>{option}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      );
    }

    const sharedProps = {
      id: fieldId,
      className: `hm-input pi-input ${step.kind === "textarea" ? "pi-textarea" : ""}`,
      value: answers[step.key],
      required: step.required,
      placeholder: step.placeholder,
      maxLength: step.maxLength,
      autoComplete: step.autoComplete,
      inputMode: step.inputMode,
      "aria-labelledby": questionId,
      "aria-describedby": describedBy,
      onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        updateAnswer(step.key, event.target.value),
    };

    return step.kind === "textarea" ? (
      <textarea {...sharedProps} rows={4} />
    ) : (
      <input {...sharedProps} type={step.kind === "email" ? "email" : "text"} />
    );
  };

  if (status === "sent") {
    return (
      <div className={`pi-success ${className}`} role="status">
        <span className="pi-success-icon" aria-hidden="true">
          <Check />
        </span>
        <p className="pi-kicker">Inquiry sent</p>
        <h2>Thank you{answers.name ? `, ${answers.name}` : ""}.</h2>
        <p>
          Your project details have been sent to StackCraft Studios. We’ll reply
          to <strong>{answers.email}</strong>.
        </p>
        <button
          type="button"
          className="pi-button pi-button--primary"
          onClick={onCancel ?? resetForm}
        >
          {onCancel ? "Done" : "Start another inquiry"}
          <ArrowRight aria-hidden="true" />
        </button>
      </div>
    );
  }

  return (
    <form
      className={`pi-form ${className}`}
      onSubmit={handleSubmit}
      aria-label="Project inquiry questionnaire"
      noValidate
    >
      <div
        className="pi-progress"
        role="progressbar"
        aria-label="Project inquiry progress"
        aria-valuemin={1}
        aria-valuemax={STEPS.length}
        aria-valuenow={stepIndex + 1}
      >
        <span
          className="pi-progress-bar"
          style={{ width: `${((stepIndex + 1) / STEPS.length) * 100}%` }}
        />
      </div>
      <div className="pi-progress-meta">
        <span>Project inquiry</span>
        <span>
          Question {stepIndex + 1} of {STEPS.length}
        </span>
      </div>

      <div className="pi-step" key={step.key}>
        <p className="pi-kicker">Start a project</p>
        <h2
          ref={questionRef}
          id={questionId}
          className="pi-question"
          tabIndex={-1}
        >
          {step.question}
        </h2>
        {step.description ? (
          <p className="pi-description">{step.description}</p>
        ) : null}
        <div className="pi-field">{renderField()}</div>
      </div>

      {error ? (
        <p id={errorId} className="pi-error" role="alert">
          {error}
        </p>
      ) : null}
      {status === "error" && draftHref ? (
        <p className="pi-fallback">
          Prefer to send it yourself?{" "}
          <a href={draftHref}>Open a pre-filled email draft</a>.
        </p>
      ) : null}

      <div className="pi-actions">
        {stepIndex > 0 ? (
          <button type="button" className="pi-back" onClick={goBack}>
            <ArrowLeft aria-hidden="true" />
            Back
          </button>
        ) : (
          <span />
        )}
        <button
          type="submit"
          className="pi-button pi-button--primary"
          disabled={status === "sending"}
        >
          {status === "sending"
            ? "Sending…"
            : isLastStep
              ? "Send my project details"
              : "Next question"}
          {status === "sending" ? null : <ArrowRight aria-hidden="true" />}
        </button>
      </div>
      <p className="pi-form-note">
        Every question requires an answer. Your answers will be sent to StackCraft
        Studios when you submit the final question. You can go back to review them
        at any time.
      </p>
    </form>
  );
}

type ProjectInquiryContextValue = {
  openProjectInquiry: () => void;
};

const ProjectInquiryContext = createContext<ProjectInquiryContextValue | null>(
  null,
);

export function useProjectInquiry() {
  const context = useContext(ProjectInquiryContext);
  if (!context) {
    throw new Error("useProjectInquiry must be used within ProjectInquiryProvider");
  }
  return context;
}

export function ProjectInquiryButton({
  children,
  className,
  onClick,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  const { openProjectInquiry } = useProjectInquiry();

  return (
    <button
      {...props}
      type="button"
      className={`pi-trigger ${className ?? ""}`}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) openProjectInquiry();
      }}
    >
      {children}
    </button>
  );
}

function ProjectInquiryDialog({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (!focusable.length) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (
        event.shiftKey &&
        (document.activeElement === first ||
          document.activeElement === dialogRef.current)
      ) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [onClose]);

  return (
    <div
      className="pi-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        ref={dialogRef}
        className="pi-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-inquiry-dialog-title"
        tabIndex={-1}
      >
        <div className="pi-dialog-header">
          <div>
            <p className="pi-kicker">Start a project</p>
            <h2 id="project-inquiry-dialog-title">Let’s build your website.</h2>
          </div>
          <button
            type="button"
            className="pi-close"
            onClick={onClose}
            aria-label="Close project inquiry"
          >
            <X aria-hidden="true" />
          </button>
        </div>
        <ProjectInquiryForm
          idPrefix="dialog"
          className="pi-dialog-form"
          onCancel={onClose}
        />
      </section>
    </div>
  );
}

export function ProjectInquiryProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const openProjectInquiry = useCallback(() => setOpen(true), []);
  const closeProjectInquiry = useCallback(() => setOpen(false), []);
  const value = useMemo(() => ({ openProjectInquiry }), [openProjectInquiry]);

  return (
    <ProjectInquiryContext.Provider value={value}>
      {children}
      {open ? <ProjectInquiryDialog onClose={closeProjectInquiry} /> : null}
    </ProjectInquiryContext.Provider>
  );
}
