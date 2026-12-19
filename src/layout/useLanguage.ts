import { useTranslation } from "react-i18next";

export type Language = "pt" | "en";

const STORAGE_KEY = "fintools.language";

function isLanguage(value: unknown): value is Language {
  return value === "pt" || value === "en";
}

// UC-003 BR-004, ADR-006: blocked storage or a value other than "pt" or "en" counts as no language choice.
export function storedLanguage(): Language | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return isLanguage(stored) ? stored : null;
  } catch {
    return null;
  }
}

// UC-003 BR-004: the choice is kept only after a switch; when storage refuses, it holds until the page closes (A2).
function storeLanguage(language: Language) {
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    return;
  }
}

// UC-003 BR-002: a kept choice first; otherwise the first browser language whose first part is "pt" or "en"; else pt.
export function startingLanguage(
  stored: Language | null,
  browserLanguages: readonly string[],
): Language {
  if (stored) return stored;
  for (const tag of browserLanguages) {
    const firstPart = (tag.split("-")[0] ?? "").toLowerCase();
    if (isLanguage(firstPart)) return firstPart;
  }
  return "pt";
}

export function useLanguage() {
  const { i18n } = useTranslation();
  const language: Language = i18n.language === "en" ? "en" : "pt";

  // UC-003 BR-003, BR-005: a switch changes only the texts; inputs, result and page address stay as they are.
  function toggle() {
    const next: Language = language === "pt" ? "en" : "pt";
    storeLanguage(next);
    void i18n.changeLanguage(next);
  }

  return { language, toggle };
}
