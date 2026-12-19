import { useTranslation } from "react-i18next";
import "./WaitingForCalculation.css";

export function WaitingForCalculation() {
  const { t } = useTranslation();
  return (
    <div className="waiting-for-calculation">
      <p className="waiting-for-calculation-prompt">
        {t("waiting.prompt")}
        <span className="waiting-for-calculation-cursor" aria-hidden="true">
          _
        </span>
      </p>
      <p>{t("waiting.hint")}</p>
    </div>
  );
}
