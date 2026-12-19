import i18next, { type TFunction } from "i18next";
import type { ProjectionPoint } from "../calc/projection";
import { wholeReaisText } from "./amountText";
import { durationText } from "./timeToTargetText";

// Longer amounts do not fit beside the bar on a 360 px screen (NFR-005), so the bar goes below them.
const LONGEST_AMOUNT_BESIDE_BAR = 14;

// UC-001 BR-012: each point shows its time, its amount in whole reais and that amount as a share of the target.
export function projectionRows(
  points: ProjectionPoint[],
  target: number,
  t: TFunction = i18next.t,
) {
  const rows = points.map(({ month, invested }) => ({
    month,
    duration: durationText(month, t),
    amount: wholeReaisText(invested),
    share: Math.min(invested / target, 1),
  }));
  return {
    rows,
    stacked: rows.some(
      ({ amount }) => amount.length > LONGEST_AMOUNT_BESIDE_BAR,
    ),
  };
}
