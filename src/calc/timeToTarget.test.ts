import reference from "./fixtures/time-to-target-reference.json";
import {
  monthlyInterestRate,
  timeToTarget,
  type TimeToTarget,
} from "./timeToTarget";

// Expected months come from an independent exact computation of the UC-001 BR-003 recurrence
// (Python Decimal, 50 significant digits), not from this module.
const inputs = (
  annualRate: number,
  initialAmount: number,
  monthlyInvestment: number,
  target: number,
) => ({
  annualRate,
  initialAmount,
  monthlyInvestment,
  target,
});

describe("UC-001 BR-002: monthly interest rate", () => {
  it("UC-001 BR-002: twelve months at the monthly rate yield exactly the annual rate", () => {
    const monthly = monthlyInterestRate(1200);
    expect((1 + monthly) ** 12).toBeCloseTo(1.12, 12);
    expect(monthly).toBeCloseTo(0.009488792934583, 12);
  });

  it("UC-001 BR-002: a 0% annual interest rate is a 0% monthly interest rate", () => {
    expect(monthlyInterestRate(0)).toBe(0);
  });
});

describe("UC-001 BR-003: time to target", () => {
  it.each([
    [
      "12% a year, R$ 1.000,00 a month to R$ 100.000,00",
      inputs(1200, 0, 100000, 10000000),
      71,
    ],
    [
      "10% a year, R$ 10.000,00 initial and R$ 500,00 a month to R$ 1.000.000,00",
      inputs(1000, 1000000, 50000, 100000000),
      338,
    ],
    [
      "6% a year, R$ 100,00 a month to R$ 1.000.000,00",
      inputs(600, 0, 10000, 100000000),
      805,
    ],
    [
      "12,50% a year, R$ 5.000,00 initial and no monthly investment to R$ 10.000,00",
      inputs(1250, 500000, 0, 1000000),
      71,
    ],
    [
      "99.999,99% a year from R$ 0,01 to R$ 9.999.999.999.999,99",
      inputs(9999999, 1, 0, 999999999999999),
      60,
    ],
  ])(
    "UC-001 BR-003: %s takes the reference number of months",
    (_, given, months) => {
      expect(timeToTarget(given)).toEqual({ kind: "months", months });
    },
  );

  // Exact by construction: with no monthly investment the amount after 12·k months is initial × (1 + annual rate)^k,
  // so a target set to that product is reached (equal to) at month 12·k, not a month later.
  it.each([
    ["1%", inputs(100, 10000, 0, 10100), 12],
    ["8%", inputs(800, 10000, 0, 10800), 12],
    ["12,50%", inputs(1250, 10000, 0, 11250), 12],
    ["20%", inputs(2000, 100000, 0, 120000), 12],
    ["50%", inputs(5000, 1000000, 0, 1500000), 12],
    ["10% over two years", inputs(1000, 100000, 0, 121000), 24],
  ])(
    "UC-001 BR-003/FR-002: at %s a target equal to the compounded initial amount is reached in that month",
    (_, given, months) => {
      expect(timeToTarget(given)).toEqual({ kind: "months", months });
    },
  );

  it("UC-001 BR-003: amounts are not rounded and add up exactly at 0% (10 × R$ 0,10 reaches R$ 1,00 in 10 months)", () => {
    expect(timeToTarget(inputs(0, 0, 10, 100))).toEqual({
      kind: "months",
      months: 10,
    });
  });
});

describe("UC-001 NFR-002: time to target accuracy", () => {
  // 300 seeded random valid inputs, each computed exactly by scripts/time_to_target_reference.py.
  it("UC-001 NFR-002: matches the exact reference computation to the month for every reference case", () => {
    const mismatches = reference.filter(({ months, ...given }) => {
      const expected: TimeToTarget =
        months === null
          ? { kind: "beyondHorizon" }
          : months === 0
            ? { kind: "alreadyReached" }
            : { kind: "months", months };
      return JSON.stringify(timeToTarget(given)) !== JSON.stringify(expected);
    });
    expect(mismatches).toEqual([]);
  });
});

describe("UC-001 BR-004: target already reached", () => {
  it.each([
    ["equal to", 100000],
    ["greater than", 100001],
  ])(
    "UC-001 BR-004: an initial amount %s the target amount is a time to target of 0 months",
    (_, initial) => {
      expect(timeToTarget(inputs(1000, initial, 0, 100000))).toEqual({
        kind: "alreadyReached",
      });
    },
  );
});

describe("UC-001 BR-005: calculation horizon", () => {
  it("UC-001 BR-005: a time to target of exactly 1,200 months is shown", () => {
    expect(timeToTarget(inputs(0, 0, 100, 120000))).toEqual({
      kind: "months",
      months: 1200,
    });
  });

  it("UC-001 BR-005: a target first reached after month 1,200 has no time to target", () => {
    expect(timeToTarget(inputs(0, 0, 100, 120001))).toEqual({
      kind: "beyondHorizon",
    });
  });

  it("UC-001 BR-005: a target that is never reached has no time to target", () => {
    expect(timeToTarget(inputs(0, 0, 0, 100))).toEqual({
      kind: "beyondHorizon",
    });
    expect(timeToTarget(inputs(100, 0, 1, 999999999999999))).toEqual({
      kind: "beyondHorizon",
    });
  });
});
