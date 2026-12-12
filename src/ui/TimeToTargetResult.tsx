import type { TimeToTarget } from "../calc/timeToTarget";
import { timeToTargetText } from "../utils/timeToTargetText";

// UC-001 BR-007: every result is shown with the estimate notice.
const ESTIMATE_NOTICE =
  "Estimativa com base nos valores informados, considerando taxa e aporte mensal constantes, sem inflação, impostos ou taxas. Não é recomendação de investimento.";

// The specification asks for these statements but gives no wording (UC-001 A3, A4).
const ALREADY_REACHED_STATEMENT = "Você já tem o valor da meta.";
const BEYOND_HORIZON_STATEMENT = "A meta não é alcançada em 100 anos.";

export function TimeToTargetResult({ result }: { result: TimeToTarget }) {
  return (
    <div role="status" className="result">
      {result.kind === "months" && (
        <p className="result-value">{timeToTargetText(result.months)}</p>
      )}
      {result.kind === "alreadyReached" && (
        <>
          <p className="result-value">{timeToTargetText(0)}</p>
          <p>{ALREADY_REACHED_STATEMENT}</p>
        </>
      )}
      {result.kind === "beyondHorizon" && (
        <p className="result-value">{BEYOND_HORIZON_STATEMENT}</p>
      )}
      <p className="estimate-notice">{ESTIMATE_NOTICE}</p>
    </div>
  );
}
