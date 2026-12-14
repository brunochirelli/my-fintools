import { investedAtMonthEnd, monthlyInterestRate } from "./timeToTarget";
import type { TimeToTargetInputs } from "./timeToTargetInputs";

const POINTS = 5;

export type ProjectionPoint = { month: number; invested: number };

/** Amounts in centavos, not rounded. */
export type Projection = {
  ownMoney: number;
  interest: number;
  points: ProjectionPoint[];
};

export function projection(
  { annualRate, monthlyInvestment, initialAmount }: TimeToTargetInputs,
  months: number,
): Projection {
  // UC-001 BR-012: point k of 5 is at month k × time to target ÷ 5, rounded; a 0 or repeated month is left out.
  const pointMonths = new Set(
    Array.from({ length: POINTS }, (_, i) =>
      Math.round(((i + 1) * months) / POINTS),
    ),
  );
  const points: ProjectionPoint[] = [];

  const growth = 1 + monthlyInterestRate(annualRate);
  let invested = initialAmount;
  for (let month = 1; month <= months; month++) {
    invested = investedAtMonthEnd(invested, growth, monthlyInvestment);
    if (pointMonths.has(month)) points.push({ month, invested });
  }

  // UC-001 BR-011: own money is the initial amount plus the monthly investments; the rest is interest earned.
  const ownMoney = initialAmount + monthlyInvestment * months;
  return { ownMoney, interest: invested - ownMoney, points };
}
