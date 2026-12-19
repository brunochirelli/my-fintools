import { useTranslation } from "react-i18next";
import type { Projection } from "../calc/projection";
import type { TimeToTarget } from "../calc/timeToTarget";
import { timeToTargetText } from "../utils/timeToTargetText";
import { EstimateNotice } from "./EstimateNotice";
import { MoneySplit } from "./MoneySplit";
import { ProjectionPoints } from "./ProjectionPoints";
import { Result } from "./Result";
import { ResultValue } from "./ResultValue";
import { ShareLink } from "./ShareLink";

type TimeToTargetResultProps = {
  result: TimeToTarget;
  projection: Projection | null;
  target: number;
  url: string;
  query: string;
};

export function TimeToTargetResult({
  result,
  projection,
  target,
  url,
  query,
}: TimeToTargetResultProps) {
  const { t } = useTranslation();
  return (
    <Result actions={<ShareLink url={url} query={query} />}>
      {result.kind === "months" && (
        <ResultValue>{timeToTargetText(result.months, t)}</ResultValue>
      )}
      {result.kind === "alreadyReached" && (
        <>
          <ResultValue>{timeToTargetText(0, t)}</ResultValue>
          {/* The specification asks for this statement but gives no wording (UC-001 A3). */}
          <p>{t("timeToTarget.alreadyReached")}</p>
        </>
      )}
      {result.kind === "beyondHorizon" && (
        <ResultValue>{t("timeToTarget.beyondHorizon")}</ResultValue>
      )}
      {projection && (
        <>
          <MoneySplit
            ownMoney={projection.ownMoney}
            interest={projection.interest}
          />
          <ProjectionPoints points={projection.points} target={target} />
        </>
      )}
      {/* UC-001 BR-007: every result is shown with the estimate notice. */}
      <EstimateNotice>{t("timeToTarget.estimateNotice")}</EstimateNotice>
    </Result>
  );
}
