import en from "./en.json";
import pt from "./pt.json";

function keys(texts: object, prefix = ""): string[] {
  return Object.entries(texts).flatMap(([key, value]) =>
    typeof value === "object"
      ? keys(value as object, `${prefix}${key}.`)
      : [`${prefix}${key}`],
  );
}

describe("UC-003 NFR-009: complete translation", () => {
  it("UC-003 NFR-009/BR-001: every text has a Portuguese (Brazil) and an English version (ADR-005)", () => {
    expect(keys(en).sort()).toEqual(keys(pt).sort());
  });
});
