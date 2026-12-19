import { useTranslation } from "react-i18next";
import {
  copiedRequiredCapitalText,
  requiredCapitalText,
} from "../utils/requiredCapitalText";
import { CopyButton } from "./CopyButton";
import { EstimateNotice } from "./EstimateNotice";
import { Result } from "./Result";
import { ResultValue } from "./ResultValue";

export function RequiredCapitalResult({
  requiredCapital,
}: {
  requiredCapital: bigint;
}) {
  const { t } = useTranslation();
  return (
    <Result
      actions={
        <CopyButton
          label={t("requiredCapital.copy")}
          text={copiedRequiredCapitalText(requiredCapital)}
          copiedMessage={t("requiredCapital.copied")}
          failedMessage={t("requiredCapital.copyFailed")}
        />
      }
    >
      <ResultValue>{requiredCapitalText(requiredCapital)}</ResultValue>
      {/* UC-002 BR-004: every required capital is shown with the estimate notice. */}
      <EstimateNotice>{t("requiredCapital.estimateNotice")}</EstimateNotice>
    </Result>
  );
}
