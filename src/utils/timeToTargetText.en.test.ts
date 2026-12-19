import i18next from "i18next";
import { durationText, timeToTargetText } from "./timeToTargetText";

describe("UC-003 BR-008: time to target in English", () => {
  const en = i18next.getFixedT("en");

  it.each([
    [147, "12 years and 3 months (147 months)"],
    [13, "1 year and 1 month (13 months)"],
    [24, "2 years (24 months)"],
    [5, "5 months"],
    [1, "1 month"],
    [0, "0 months"],
    [1200, "100 years (1.200 months)"],
  ])("UC-003 BR-008: %i months read %s", (months, expected) => {
    expect(timeToTargetText(months, en)).toBe(expected);
  });

  it.each([
    [36, "3 years"],
    [29, "2 years and 5 months"],
    [11, "11 months"],
  ])(
    "UC-003 BR-008: a point up to the time to target at %i months reads %s",
    (months, expected) => {
      expect(durationText(months, en)).toBe(expected);
    },
  );
});
