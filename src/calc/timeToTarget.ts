import type { TimeToTargetInputs } from "./timeToTargetInputs";

// UC-001 BR-005: the calculation horizon is 1,200 months (100 years).
const CALCULATION_HORIZON_MONTHS = 1200;

// Floating-point compounding drifts from the exact amount by at most about 2 × 1,200 × 2⁻⁵² ≈ 5 × 10⁻¹³ of it over
// the horizon. An invested amount within 10⁻¹¹ of the target (about 20× that drift) counts as equal to it
// (BR-003 "equal to or greater than"), so a target the exact amount meets is not reported a month late. The
// tolerance is 0,001 centavo on a target of R$ 1.000.000,00 and about R$ 100,00 on the largest target
// (R$ 9.999.999.999.999,99), where the floating-point drift alone is already a few reais.
const EQUALITY_TOLERANCE = 1e-11;

export type TimeToTarget =
  | { kind: "alreadyReached" }
  | { kind: "months"; months: number }
  | { kind: "beyondHorizon" };

// UC-001 BR-002: monthly interest rate = (1 + annual interest rate)^(1/12) − 1, the annual rate as a fraction.
export function monthlyInterestRate(
  annualRateHundredthsOfPercent: number,
): number {
  const annual = annualRateHundredthsOfPercent / 10000;
  return (1 + annual) ** (1 / 12) - 1;
}

export function investedAtMonthEnd(
  invested: number,
  monthlyGrowth: number,
  monthlyInvestment: number,
): number {
  return invested * monthlyGrowth + monthlyInvestment;
}

// UC-001 BR-003: the invested amount starts at the initial amount; at the end of each month it compounds at the
// monthly interest rate and the monthly investment is added. Amounts stay in centavos and are never rounded, so a
// 0% rate adds whole centavos exactly.
export function timeToTarget({
  annualRate,
  target,
  monthlyInvestment,
  initialAmount,
}: TimeToTargetInputs): TimeToTarget {
  // UC-001 BR-004: an initial amount equal to or greater than the target amount is a time to target of 0 months.
  if (initialAmount >= target) return { kind: "alreadyReached" };

  const growth = 1 + monthlyInterestRate(annualRate);
  const reached = target * (1 - EQUALITY_TOLERANCE);
  let invested = initialAmount;
  // UC-001 BR-005: a target first reached after month 1,200 has no time to target; month 1,200 itself is shown.
  for (let month = 1; month <= CALCULATION_HORIZON_MONTHS; month++) {
    invested = investedAtMonthEnd(invested, growth, monthlyInvestment);
    if (invested >= reached) return { kind: "months", months: month };
  }
  return { kind: "beyondHorizon" };
}
