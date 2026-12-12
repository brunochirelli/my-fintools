import type { RequiredCapitalInputs } from "./requiredCapitalInputs";

const MONTHS_PER_YEAR = 12n;
const YIELD_UNITS_PER_WHOLE = 10_000n;

function divideHalfUp(dividend: bigint, divisor: bigint): bigint {
  return (2n * dividend + divisor) / (2n * divisor);
}

/** The required capital in whole centavos; a bigint, because the largest results exceed the exact range of a number. */
// UC-002 BR-002: required capital = target monthly passive income × 12 ÷ annual dividend yield.
// UC-002 BR-003: rounded to the nearest centavo, half up.
export function requiredCapital({
  annualDividendYield,
  targetMonthlyPassiveIncome,
}: RequiredCapitalInputs): bigint {
  const annualIncome = BigInt(targetMonthlyPassiveIncome) * MONTHS_PER_YEAR;
  return divideHalfUp(
    annualIncome * YIELD_UNITS_PER_WHOLE,
    BigInt(annualDividendYield),
  );
}
