import { centavosText } from "../utils/amountText";

type MoneySplitProps = {
  ownMoney: number;
  interest: number;
};

// UC-001 BR-011: own money and interest earned, with a bar that shows their shares.
export function MoneySplit({ ownMoney, interest }: MoneySplitProps) {
  return (
    <div className="split">
      <div className="split-bar" aria-hidden="true">
        <span className="split-own" style={{ flexGrow: ownMoney }} />
        <span className="split-interest" style={{ flexGrow: interest }} />
      </div>
      <dl className="split-legend">
        <div>
          <dt className="legend-own">Você investe</dt>
          <dd>{centavosText(ownMoney)}</dd>
        </div>
        <div>
          <dt className="legend-interest">Juros</dt>
          <dd>{centavosText(interest)}</dd>
        </div>
      </dl>
    </div>
  );
}
