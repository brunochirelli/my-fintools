import { formatDigits } from "./digits";

// UC-002 BR-003: the required capital is shown in the pt-BR format, "R$ 1.234.567,89".
export function requiredCapitalText(centavos: bigint): string {
  return `R$ ${formatDigits(centavos.toString())}`;
}

// UC-002 BR-005: the copied value has a decimal comma and no currency symbol or thousands separators.
export function copiedRequiredCapitalText(centavos: bigint): string {
  return formatDigits(centavos.toString()).replaceAll(".", "");
}
