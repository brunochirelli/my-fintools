import { formatDigits } from "./digits";

const wholeReais = new Intl.NumberFormat("pt-BR");

export function centavosText(centavos: number): string {
  return `R$ ${formatDigits(String(Math.round(centavos)))}`;
}

export function wholeReaisText(centavos: number): string {
  return `R$ ${wholeReais.format(Math.round(centavos / 100))}`;
}
