import i18next, { type TFunction } from "i18next";

// UC-003 BR-001, BR-008: counts keep the pt-BR digit grouping in both languages, "(1.200 months)".
const count = new Intl.NumberFormat("pt-BR");

const years = (n: number, t: TFunction) =>
  t("duration.year", { count: n, value: count.format(n) });
const months = (n: number, t: TFunction) =>
  t("duration.month", { count: n, value: count.format(n) });

// Years are the months divided by 12, rounded down, and months the remainder, in the singular and plural of the
// current language; a part that is 0 is left out.
export function durationText(
  totalMonths: number,
  t: TFunction = i18next.t,
): string {
  if (totalMonths < 12) return months(totalMonths, t);
  const whole = Math.floor(totalMonths / 12);
  const rest = totalMonths % 12;
  return rest === 0
    ? years(whole, t)
    : t("duration.yearsAndMonths", {
        years: years(whole, t),
        months: months(rest, t),
      });
}

// UC-001 BR-006: the duration, followed by the total months from 12 months on. 0 months reads "0 meses" (BR-004).
export function timeToTargetText(
  totalMonths: number,
  t: TFunction = i18next.t,
): string {
  if (totalMonths < 12) return durationText(totalMonths, t);
  return t("duration.withTotal", {
    duration: durationText(totalMonths, t),
    total: months(totalMonths, t),
  });
}
