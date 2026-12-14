import type { ChangeEvent, ClipboardEvent } from "react";
import { digitsOf, formatDigits, normalizeDigits } from "../utils/digits";
import "./DigitInput.css";

type DigitInputProps = {
  id: string;
  label: string;
  value: string;
  maxDigits: number;
  prefix?: string;
  suffix?: string;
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

  // UC-002 BR-001: both inputs accept digits only and are formatted as in UC-001 BR-001.
  // UC-001 BR-001: digits only, formatted while typing; any other typed character is dropped, and an input that
  // holds its maximum number of digits ignores a further typed digit.
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const typed = digitsOf(event.target.value);
    const shown = digitsOf(formatDigits(value));
    let next = normalizeDigits(typed);
    const deletedDigitFromZero = value === "0" && typed.length < shown.length;
    if (deletedDigitFromZero) next = "";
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
    <div className="digit-input">
      <label htmlFor={id}>{label}</label>
      <div className="digit-input-box">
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
        <p id={problemId} className="digit-input-problem">
          {problem}
        </p>
      )}
    </div>
  );
}
