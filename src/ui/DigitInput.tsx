import type { ChangeEvent, ClipboardEvent } from "react";
import { digitsOf, formatDigits, normalizeDigits } from "../utils/digits";

type DigitInputProps = {
  id: string;
  label: string;
  /** The value as digits, last two are the decimal places; empty when nothing is entered. */
  value: string;
  maxDigits: number;
  prefix?: string;
  suffix?: string;
  /** The message that marks the input as invalid. */
  problem?: string;
  onChange: (digits: string) => void;
};

export function DigitInput({
  id,
  label,
  value,
  maxDigits,
  prefix,
  suffix,
  problem,
  onChange,
}: DigitInputProps) {
  const problemId = `${id}-problem`;

  // UC-001 BR-001: digits only, formatted while typing; any other typed character is dropped, and an input that
  // holds its maximum number of digits ignores a further typed digit.
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const typed = digitsOf(event.target.value);
    const shown = digitsOf(formatDigits(value));
    let next = normalizeDigits(typed);
    // Deleting a digit from R$ 0,00 empties the input instead of keeping it at zero.
    if (value === "0" && typed.length < shown.length) next = "";
    // A dropped character leaves the digits as they were: the input did not change (BR-009).
    if (next.length > maxDigits || next === value) return;
    onChange(next);
  }

  // UC-001 BR-001: a pasted value replaces the whole value; its other characters are dropped, and a value whose
  // digits alone are more than the input takes is ignored as a whole.
  function handlePaste(event: ClipboardEvent<HTMLInputElement>) {
    event.preventDefault();
    const pasted = digitsOf(event.clipboardData.getData("text"));
    const next = normalizeDigits(pasted);
    if (pasted.length > maxDigits || next === value) return;
    onChange(next);
  }

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="field-box">
        {prefix && <span aria-hidden="true">{prefix}</span>}
        <input
          id={id}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          value={formatDigits(value)}
          aria-invalid={problem ? true : undefined}
          aria-describedby={problem ? problemId : undefined}
          onChange={handleChange}
          onPaste={handlePaste}
        />
        {suffix && <span aria-hidden="true">{suffix}</span>}
      </div>

      {problem && (
        <p id={problemId} className="field-problem">
          {problem}
        </p>
      )}
    </div>
  );
}
