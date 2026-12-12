import type { ProjectionPoint } from "../calc/projection";
import { projectionRows } from "../utils/projectionRows";

type ProjectionPointsProps = {
  points: ProjectionPoint[];
  target: number;
};

export function ProjectionPoints({ points, target }: ProjectionPointsProps) {
  const { rows, stacked } = projectionRows(points, target);

  return (
    <>
      <h3>No caminho</h3>
      <ol className={stacked ? "points points-stacked" : "points"}>
        {rows.map(({ month, duration, amount, share }) => (
          <li key={month}>
            <span>{duration}</span>
            <span className="points-bar" aria-hidden="true">
              <span style={{ width: `${share * 100}%` }} />
            </span>
            <span className="points-amount">{amount}</span>
          </li>
        ))}
      </ol>
    </>
  );
}
