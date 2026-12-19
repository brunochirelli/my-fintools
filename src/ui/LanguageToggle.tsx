import { useTranslation } from "react-i18next";
import { Button } from "./Button";

type LanguageToggleProps = {
  onToggle: () => void;
};

// UC-003 BR-006: like the theme button, it shows the language it switches to: the short code, and the full name
// in that language as its label ("EN" and "English" while Portuguese is shown, "PT" and "Português" while English is).
export function LanguageToggle({ onToggle }: LanguageToggleProps) {
  const { t } = useTranslation();
  const label = t("language.switchLabel");

  return (
    <Button variant="icon" aria-label={label} title={label} onClick={onToggle}>
      {t("language.switchCode")}
    </Button>
  );
}
