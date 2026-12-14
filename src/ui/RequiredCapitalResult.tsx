import {
  copiedRequiredCapitalText,
  requiredCapitalText,
} from "../utils/requiredCapitalText";
import { CopyButton } from "./CopyButton";
import { EstimateNotice } from "./EstimateNotice";
import { Result } from "./Result";
import { ResultValue } from "./ResultValue";

// UC-002 BR-004: every required capital is shown with the estimate notice.
const ESTIMATE_NOTICE =
  "Estimativa com base nos valores informados, considerando rendimento de dividendos constante, sem inflação, impostos ou taxas. Não é recomendação de investimento.";

export function RequiredCapitalResult({
  requiredCapital,
}: {
  requiredCapital: bigint;
}) {
  return (
    <Result
      actions={
        <CopyButton
          label="Copiar valor"
          text={copiedRequiredCapitalText(requiredCapital)}
          copiedMessage="Valor copiado."
          failedMessage="Não foi possível copiar o valor."
        />
      }
    >
      <ResultValue>{requiredCapitalText(requiredCapital)}</ResultValue>
      <EstimateNotice>{ESTIMATE_NOTICE}</EstimateNotice>
    </Result>
  );
}
