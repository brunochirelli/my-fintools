import type { InputProblem } from "../calc/timeToTargetInputs";

// UC-001 BR-001: the message at a marked input names the problem.
// UC-002 BR-001: the required-capital calculator uses the same texts.
export const PROBLEM_MESSAGES: Record<InputProblem, string> = {
  required: "Campo obrigatório.",
  zero: "Informe um valor maior que zero.",
  invalid: "Valor inválido.",
};
