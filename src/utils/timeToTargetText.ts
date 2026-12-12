const count = new Intl.NumberFormat("pt-BR");

const years = (n: number) => `${count.format(n)} ${n === 1 ? "ano" : "anos"}`;
const months = (n: number) => `${count.format(n)} ${n === 1 ? "mês" : "meses"}`;

// UC-001 BR-006: years are the months divided by 12, rounded down, and months the remainder, in pt-BR singular
// and plural; a part that is 0 is left out; the total months follow from 12 months on. 0 months reads "0 meses"
// (BR-004).
export function timeToTargetText(totalMonths: number): string {
  if (totalMonths < 12) return months(totalMonths);
  const whole = Math.floor(totalMonths / 12);
  const rest = totalMonths % 12;
  const parts = rest === 0 ? years(whole) : `${years(whole)} e ${months(rest)}`;
  return `${parts} (${months(totalMonths)})`;
}
