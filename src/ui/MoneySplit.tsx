import { centavosText } from "../utils/amountText";
import "./MoneySplit.css";

type MoneySplitProps = {
  ownMoney: number;
  interest: number;
};

// UC-001 BR-011: own money and interest earned, with a bar that shows their shares.
export function MoneySplit({ ownMoney, interest }: MoneySplitProps) {
  return (
    <div className="money-split">
      <div className="money-split-bar" aria-hidden="true">
        <span className="money-split-own" style={{ flexGrow: ownMoney }} />
        <span className="money-split-interest" style={{ flexGrow: interest }} />
      </div>
      <dl className="money-split-legend">
        <div>
          <dt className="money-split-legend-own">Você investe</dt>
          <dd>{centavosText(ownMoney)}</dd>
        </div>
        <div>
          <dt className="money-split-legend-interest">Juros</dt>
          <dd>{centavosText(interest)}</dd>
        </div>
      </dl>
    </div>
  );
}
