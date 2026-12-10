import type { InputProblem } from "../calc/timeToTargetInputs";

// UC-001 BR-001: the message at a marked input names the problem.
export const PROBLEM_MESSAGES: Record<InputProblem, string> = {
  required: "Campo obrigatório.",
  zero: "Informe um valor maior que zero.",
  invalid: "Valor inválido.",
};
