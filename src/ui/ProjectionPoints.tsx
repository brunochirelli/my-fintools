import { useTranslation } from "react-i18next";
import type { ProjectionPoint } from "../calc/projection";
import { projectionRows } from "../utils/projectionRows";
import "./ProjectionPoints.css";

type ProjectionPointsProps = {
  points: ProjectionPoint[];
  target: number;
};

export function ProjectionPoints({ points, target }: ProjectionPointsProps) {
  const { t } = useTranslation();
  const { rows, stacked } = projectionRows(points, target, t);

  return (
    <div className="projection-points">
      <h3 className="projection-points-title">
        {t("timeToTarget.alongTheWay")}
      </h3>
      <ol
        className={
          stacked
            ? "projection-points-list projection-points-stacked"
            : "projection-points-list"
        }
      >
        {rows.map(({ month, duration, amount, share }) => (
          <li key={month}>
            <span>{duration}</span>
            <span className="projection-points-bar" aria-hidden="true">
              <span style={{ width: `${share * 100}%` }} />
            </span>
            <span className="projection-points-amount">{amount}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
