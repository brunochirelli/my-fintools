import { requiredCapital } from "./requiredCapital";

// Expected centavos come from exact fractions (Python Fraction) of the UC-002 BR-002 formula, not from this module.
const capital = (
  targetMonthlyPassiveIncome: number,
  annualDividendYield: number,
) => requiredCapital({ targetMonthlyPassiveIncome, annualDividendYield });

describe("UC-002 BR-002: required capital", () => {
  it.each([
    ["R$ 5.000,00 a month at 6,00%", 500_000, 600, 100_000_000n],
    ["R$ 5.000,00 a month at 8,00%", 500_000, 800, 75_000_000n],
    ["R$ 50.000,09 a month at 6,00%", 5_000_009, 600, 1_000_001_800n],
  ])("UC-002 BR-002: %s", (_, income, dividendYield, centavos) => {
    expect(capital(income, dividendYield)).toBe(centavos);
  });
});

describe("UC-002 BR-003: rounding to the nearest centavo, half up", () => {
  it.each([
    ["below half goes down", 100_000, 700, 17_142_857n],
    ["above half goes up", 200_000, 900, 26_666_667n],
    ["exactly 0,5 centavo goes up", 1, 240_000, 1n],
    ["exactly 1,5 centavos goes up", 3, 240_000, 2n],
    ["just under 0,5 centavo goes down", 1, 240_001, 0n],
  ])("UC-002 BR-003: %s", (_, income, dividendYield, centavos) => {
    expect(capital(income, dividendYield)).toBe(centavos);
  });
});

describe("UC-002 NFR-001: accuracy at the input limits", () => {
  it.each([
    [
      "the largest income at the smallest yield",
      999_999_999_999_999,
      1,
      119_999_999_999_999_880_000n,
    ],
    [
      "the largest income at the largest yield",
      999_999_999_999_999,
      9_999_999,
      12_000_001_200_000n,
    ],
    ["the smallest income at the largest yield", 1, 9_999_999, 0n],
  ])("UC-002 NFR-001: %s", (_, income, dividendYield, centavos) => {
    expect(capital(income, dividendYield)).toBe(centavos);
  });
});
