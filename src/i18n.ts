import i18next from "i18next";
import { initReactI18next } from "react-i18next";
import { startingLanguage, storedLanguage } from "./layout/useLanguage";
import en from "./locales/en.json";
import pt from "./locales/pt.json";

// UC-003 BR-001: every text the investor reads comes from these files; numbers keep the pt-BR format (ADR-005).
// UC-003 BR-007, BR-008: en.json holds the English texts the use cases fix word for word.
i18next.on("languageChanged", (language) => {
  document.documentElement.lang = language === "en" ? "en" : "pt-BR";
});

void i18next.use(initReactI18next).init({
  resources: { pt: { translation: pt }, en: { translation: en } },
  lng: startingLanguage(storedLanguage(), navigator.languages ?? []),
  fallbackLng: "pt",
  supportedLngs: ["pt", "en"],
  interpolation: { escapeValue: false },
  initAsync: false,
});

export default i18next;
