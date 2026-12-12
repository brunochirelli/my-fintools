import { isBelowFold } from "./isBelowFold";

describe("isBelowFold", () => {
  it("is true for a result stacked under the inputs", () => {
    expect(isBelowFold(700, 740)).toBe(true);
  });

  it("is false for a result beside the inputs", () => {
    expect(isBelowFold(100, 600)).toBe(false);
  });
});
