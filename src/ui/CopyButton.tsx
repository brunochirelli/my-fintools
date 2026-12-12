import { useState } from "react";

type CopyButtonProps = {
  label: string;
  text: string;
};

type CopyOutcome = "copied" | "failed";

const OUTCOME_MESSAGES: Record<CopyOutcome, string> = {
  copied: "Valor copiado.",
  failed: "Não foi possível copiar o valor.",
};

export function CopyButton({ label, text }: CopyButtonProps) {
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
    <div className="copy">
      <button type="button" onClick={copy}>
        {label}
      </button>
      <span role="status">{outcome && OUTCOME_MESSAGES[outcome]}</span>
    </div>
  );
}
