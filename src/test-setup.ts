import "@testing-library/jest-dom/vitest";

// jsdom reports en-US; the existing tests cover the default language, Portuguese (Brazil) (UC-003 BR-002).
Object.defineProperty(navigator, "languages", {
  value: ["pt-BR"],
  configurable: true,
});
await import("./i18n");
