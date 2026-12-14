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
  return (
    <section className="calculator">
      <Window title="ENTRADA.DAT">
        <h2 className="calculator-title">{title}</h2>
        {input}
      </Window>
      <Window title="RESULTADO.TXT" ref={resultRef}>
        {result}
      </Window>
    </section>
  );
}
