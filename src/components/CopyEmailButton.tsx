import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { CONTACT_EMAIL } from "../constants";

type CopyStatus = "idle" | "copied" | "error";

export function CopyEmailButton() {
  const [status, setStatus] = useState<CopyStatus>("idle");

  const copyEmail = async () => {
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="mt-5">
      <button
        type="button"
        onClick={copyEmail}
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/30 px-4 py-2 text-sm text-primary transition-colors hover:bg-primary hover:text-black focus-visible:bg-primary focus-visible:text-black"
      >
        {status === "copied" ? (
          <Check aria-hidden="true" className="h-4 w-4" />
        ) : (
          <Copy aria-hidden="true" className="h-4 w-4" />
        )}
        {status === "copied" ? "Email copied" : "Copy email address"}
      </button>
      <p
        className="mt-2 min-h-5 text-xs leading-relaxed text-primary/80"
        aria-live="polite"
      >
        {status === "copied"
          ? "Email address copied to your clipboard."
          : status === "error"
            ? "Copy is unavailable in this browser. You can select the email address above."
            : ""}
      </p>
    </div>
  );
}

export default CopyEmailButton;
