import {
  copiedRequiredCapitalText,
  requiredCapitalText,
} from "../utils/requiredCapitalText";
import { CopyButton } from "./CopyButton";

// UC-002 BR-004: every required capital is shown with the estimate notice.
const ESTIMATE_NOTICE =
  "Estimativa com base nos valores informados, considerando rendimento de dividendos constante, sem inflação, impostos ou taxas. Não é recomendação de investimento.";

export function RequiredCapitalResult({
  requiredCapital,
}: {
  requiredCapital: bigint;
}) {
  return (
    <div className="result">
      <div role="status">
        <p className="result-value">{requiredCapitalText(requiredCapital)}</p>
        <p className="estimate-notice">{ESTIMATE_NOTICE}</p>
      </div>
      <CopyButton
        label="Copiar valor"
        text={copiedRequiredCapitalText(requiredCapital)}
        copiedMessage="Valor copiado."
        failedMessage="Não foi possível copiar o valor."
      />
    </div>
  );
}
