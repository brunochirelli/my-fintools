import { checkTimeToTargetInputs } from "./timeToTargetInputs";

const valid = {
  annualRate: "1250",
  target: "50000000",
  monthlyInvestment: "100000",
  initialAmount: "0",
};

describe("UC-001 BR-001: checking the time-to-target inputs", () => {
  it("UC-001 BR-001: reads valid digit strings as centavos and hundredths of a percent", () => {
    expect(checkTimeToTargetInputs(valid)).toEqual({
      ok: true,
      value: {
        annualRate: 1250,
        target: 50000000,
        monthlyInvestment: 100000,
        initialAmount: 0,
      },
    });
  });

  it("UC-001 BR-001: all four inputs are required; an empty or missing input is reported as required", () => {
    expect(
      checkTimeToTargetInputs({
        ...valid,
        target: "",
        initialAmount: undefined,
      }),
    ).toEqual({
      ok: false,
      problems: { target: "required", initialAmount: "required" },
    });
  });

  it.each([
    ["a decimal point", "5000.00"],
    ["a decimal comma", "5000,00"],
    ["a minus sign (negative)", "-100"],
    ["letters", "abc"],
    ["a thousands separator", "1.000"],
  ])("UC-001 BR-001/BR-008: a link value with %s is invalid", (_, value) => {
    expect(
      checkTimeToTargetInputs({ ...valid, monthlyInvestment: value }),
    ).toEqual({
      ok: false,
      problems: { monthlyInvestment: "invalid" },
    });
  });

  it("UC-001 BR-001/BR-008: an amount with more than 15 digits or a rate with more than 7 digits is invalid", () => {
    expect(
      checkTimeToTargetInputs({
        ...valid,
        target: "1000000000000000",
        annualRate: "10000000",
      }),
    ).toEqual({
      ok: false,
      problems: { target: "invalid", annualRate: "invalid" },
    });
  });

  it("UC-001 BR-001: a target amount of R$ 0,00 is reported as zero", () => {
    expect(checkTimeToTargetInputs({ ...valid, target: "000" })).toEqual({
      ok: false,
      problems: { target: "zero" },
    });
  });

  it("UC-001 BR-001: a 0% annual interest rate and R$ 0,00 monthly investment and initial amount are valid", () => {
    expect(
      checkTimeToTargetInputs({
        annualRate: "0",
        target: "1",
        monthlyInvestment: "0",
        initialAmount: "0",
      }),
    ).toEqual({
      ok: true,
      value: {
        annualRate: 0,
        target: 1,
        monthlyInvestment: 0,
        initialAmount: 0,
      },
    });
  });

  it("UC-001 BR-001: R$ 9.999.999.999.999,99 and 99.999,99% are the largest valid values", () => {
    const check = checkTimeToTargetInputs({
      annualRate: "9999999",
      target: "999999999999999",
      monthlyInvestment: "999999999999999",
      initialAmount: "999999999999999",
    });
    expect(check).toEqual({
      ok: true,
      value: {
        annualRate: 9999999,
        target: 999999999999999,
        monthlyInvestment: 999999999999999,
        initialAmount: 999999999999999,
      },
    });
  });
});
