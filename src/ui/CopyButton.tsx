import { useState } from "react";
import { Button } from "./Button";
import "./CopyButton.css";

type CopyButtonProps = {
  label: string;
  text: string;
  copiedMessage: string;
  failedMessage: string;
};

type CopyOutcome = "copied" | "failed";

export function CopyButton({
  label,
  text,
  copiedMessage,
  failedMessage,
}: CopyButtonProps) {
  const [outcome, setOutcome] = useState<CopyOutcome | null>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setOutcome("copied");
    } catch {
      setOutcome("failed");
    }
  }

  return (
    <div className="copy-button">
      <Button onClick={copy}>{label}</Button>
      <span aria-live="polite">
        {outcome && (outcome === "copied" ? copiedMessage : failedMessage)}
      </span>
    </div>
  );
}
