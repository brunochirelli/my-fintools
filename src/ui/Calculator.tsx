import { useTranslation } from "react-i18next";
import type { ReactNode, Ref } from "react";
import { Window } from "./Window";
import "./Calculator.css";

type CalculatorProps = {
  title: string;
  input: ReactNode;
  result: ReactNode;
  resultRef: Ref<HTMLDivElement>;
};

export function Calculator({
  title,
  input,
  result,
  resultRef,
}: CalculatorProps) {
  const { t } = useTranslation();
  return (
    <section className="calculator">
      <Window title={t("window.input")}>
        <h2 className="calculator-title">{title}</h2>
        {input}
      </Window>
      <Window title={t("window.result")} ref={resultRef}>
        {result}
      </Window>
    </section>
  );
}
