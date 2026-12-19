import i18next, { type TFunction } from "i18next";
import type { InputProblem } from "../calc/timeToTargetInputs";

// UC-001 BR-001: the message at a marked input names the problem.
// UC-002 BR-001: the required-capital calculator uses the same texts.
export function problemMessage(
  problem: InputProblem,
  t: TFunction = i18next.t,
): string {
  return t(`problem.${problem}`);
}
