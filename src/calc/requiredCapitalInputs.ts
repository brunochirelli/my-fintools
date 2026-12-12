import { z } from "zod";
import {
  AMOUNT_MAX_DIGITS,
  digits,
  problem,
  RATE_MAX_DIGITS,
  type InputProblem,
} from "./timeToTargetInputs";

/** The inputs of the required-capital calculator, each as the digits the investor entered (last two are decimals). */
export type RequiredCapitalFields = {
  annualDividendYield: string;
  targetMonthlyPassiveIncome: string;
};

export type RequiredCapitalField = keyof RequiredCapitalFields;

/** The income in centavos, the annual dividend yield in hundredths of a percent (6,00% = 600). */
export type RequiredCapitalInputs = Record<RequiredCapitalField, number>;

/** The problem of each input that breaks BR-001; an input without a problem is absent. */
export type RequiredCapitalProblems = Partial<
  Record<RequiredCapitalField, InputProblem>
>;

export type RequiredCapitalCheck =
  | { ok: true; value: RequiredCapitalInputs }
  | { ok: false; problems: RequiredCapitalProblems };

/** A field as the page holds it: missing (not in the page address) counts as empty. */
export type RawRequiredCapitalFields = Record<
  RequiredCapitalField,
  string | null | undefined
>;

const greaterThanZero = (maxDigits: number) =>
  digits(maxDigits).refine((value) => value > 0, problem("zero"));

// UC-002 BR-001: both inputs are required, within their maximum, and greater than zero.
const schema = z.object({
  annualDividendYield: greaterThanZero(RATE_MAX_DIGITS),
  targetMonthlyPassiveIncome: greaterThanZero(AMOUNT_MAX_DIGITS),
});

export function checkRequiredCapitalInputs(
  fields: RawRequiredCapitalFields,
): RequiredCapitalCheck {
  const result = schema.safeParse(fields);
  if (result.success) return { ok: true, value: result.data };

  const problems: RequiredCapitalProblems = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as RequiredCapitalField;
    problems[field] ??= issue.message as InputProblem;
  }
  return { ok: false, problems };
}
