import { timeToTargetText } from "./timeToTargetText";

describe("UC-001 BR-006: display of the time to target", () => {
  it.each([
    [147, "12 anos e 3 meses (147 meses)"],
    [13, "1 ano e 1 mês (13 meses)"],
    [24, "2 anos (24 meses)"],
    [12, "1 ano (12 meses)"],
    [25, "2 anos e 1 mês (25 meses)"],
    [23, "1 ano e 11 meses (23 meses)"],
  ])('UC-001 BR-006: %i months reads "%s"', (months, text) => {
    expect(timeToTargetText(months)).toBe(text);
  });

  it.each([
    [5, "5 meses"],
    [1, "1 mês"],
    [11, "11 meses"],
  ])(
    'UC-001 BR-006: under 12 months, %i months reads "%s" without the total',
    (months, text) => {
      expect(timeToTargetText(months)).toBe(text);
    },
  );

  it('UC-001 BR-004: 0 months reads "0 meses"', () => {
    expect(timeToTargetText(0)).toBe("0 meses");
  });

  it("UC-001 BR-006: a total of 1,000 months or more uses the pt-BR thousands separator (C-003)", () => {
    expect(timeToTargetText(1200)).toBe("100 anos (1.200 meses)");
  });
});
