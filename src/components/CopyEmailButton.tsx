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
    <div>
      <button type="button" onClick={copyEmail} className="hm-copy-button">
        {status === "copied" ? (
          <Check aria-hidden="true" />
        ) : (
          <Copy aria-hidden="true" />
        )}
        {status === "copied" ? "Email copied" : "Copy email address"}
      </button>
      <p className="hm-copy-status" aria-live="polite">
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
