import { z } from "zod";

/** The inputs of the time-to-target calculator, each as the digits the investor entered (last two are decimals). */
export type TimeToTargetFields = {
  annualRate: string;
  target: string;
  monthlyInvestment: string;
  initialAmount: string;
};

export type TimeToTargetField = keyof TimeToTargetFields;

/** Amounts in centavos, the annual interest rate in hundredths of a percent (12,50% = 1250). */
export type TimeToTargetInputs = Record<TimeToTargetField, number>;

export type InputProblem = "required" | "zero" | "invalid";

/** The problem of each input that breaks BR-001; an input without a problem is absent. */
export type InputProblems = Partial<Record<TimeToTargetField, InputProblem>>;

export type InputCheck =
  | { ok: true; value: TimeToTargetInputs }
  | { ok: false; problems: InputProblems };

/** A field as the page holds it: missing (not in the page address) counts as empty. */
export type RawTimeToTargetFields = Record<
  TimeToTargetField,
  string | null | undefined
>;

export const problem = (code: InputProblem) => ({ error: code });

// UC-001 BR-001: every amount holds at most 15 digits (R$ 9.999.999.999.999,99).
export const AMOUNT_MAX_DIGITS = 15;
// UC-001 BR-001: the annual interest rate holds at most 7 digits (99.999,99%).
export const RATE_MAX_DIGITS = 7;

// UC-001 BR-001: all four inputs are required, hold digits only, and stay within their number of digits.
// UC-001 BR-008: a link value that holds another character (a minus sign included) or too many digits is invalid.
export const digits = (maxDigits: number) =>
  z
    .string()
    .nullish()
    .transform((value) => value ?? "")
    .pipe(
      z
        .string()
        .min(1, { ...problem("required"), abort: true })
        .regex(/^\d+$/, { ...problem("invalid"), abort: true })
        .max(maxDigits, problem("invalid")),
    )
    .transform(Number);

const schema = z.object({
  annualRate: digits(RATE_MAX_DIGITS),
  // UC-001 BR-001: the target amount is greater than R$ 0,00.
  target: digits(AMOUNT_MAX_DIGITS).refine(
    (centavos) => centavos > 0,
    problem("zero"),
  ),
  monthlyInvestment: digits(AMOUNT_MAX_DIGITS),
  initialAmount: digits(AMOUNT_MAX_DIGITS),
});

export function checkTimeToTargetInputs(
  fields: RawTimeToTargetFields,
): InputCheck {
  const result = schema.safeParse(fields);
  if (result.success) return { ok: true, value: result.data };

  const problems: InputProblems = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as TimeToTargetField;
    problems[field] ??= issue.message as InputProblem;
  }
  return { ok: false, problems };
}
