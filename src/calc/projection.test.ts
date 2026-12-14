import { projection } from "./projection";

// Expected values come from an independent computation of the UC-001 BR-003 recurrence
// (Python Decimal, 50 significant digits), not from this module.
const design = {
  annualRate: 1000,
  initialAmount: 5000000,
  monthlyInvestment: 200000,
  target: 100000000,
};

const rounded = (points: { month: number; invested: number }[]) =>
  points.map(({ month, invested }) => [month, Math.round(invested)]);

describe("UC-001 BR-011: own money and interest earned", () => {
  it("UC-001 BR-011: splits the invested amount at the time to target", () => {
    const { ownMoney, interest } = projection(design, 180);

    expect(ownMoney).toBe(41000000);
    expect(Math.round(interest)).toBe(59575035);
  });

  it("UC-001 BR-011: at 0% there is no interest earned", () => {
    expect(
      projection(
        {
          annualRate: 0,
          initialAmount: 0,
          monthlyInvestment: 100,
          target: 300,
        },
        3,
      ).interest,
    ).toBe(0);
  });
});

describe("UC-001 BR-012: points up to the time to target", () => {
  it("UC-001 BR-012: five points in equal fifths, the last at the time to target", () => {
    expect(rounded(projection(design, 180).points)).toEqual([
      [36, 14956835],
      [72, 28209383],
      [108, 45848524],
      [144, 69326221],
      [180, 100575035],
    ]);
  });

  it("UC-001 BR-012: rounds each point to the nearest month", () => {
    const inputs = {
      annualRate: 1200,
      initialAmount: 0,
      monthlyInvestment: 100000,
      target: 10000000,
    };

    expect(projection(inputs, 71).points.map((point) => point.month)).toEqual([
      14, 28, 43, 57, 71,
    ]);
  });

  it.each([
    [1, [1]],
    [3, [1, 2, 3]],
    [5, [1, 2, 3, 4, 5]],
  ])(
    "UC-001 BR-012: a time to target of %i months leaves out zero and repeated months",
    (months, expected) => {
      const inputs = {
        annualRate: 0,
        initialAmount: 0,
        monthlyInvestment: 100,
        target: 100 * months,
      };

      expect(
        projection(inputs, months).points.map((point) => point.month),
      ).toEqual(expected);
    },
  );
});
