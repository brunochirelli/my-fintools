import { parseAsString, useQueryStates } from "nuqs";
import { useRef, useState, type FormEvent } from "react";
import { flushSync } from "react-dom";
import { requiredCapital } from "../calc/requiredCapital";
import {
  checkRequiredCapitalInputs,
  type RawRequiredCapitalFields,
  type RequiredCapitalField,
  type RequiredCapitalFields,
  type RequiredCapitalProblems,
} from "../calc/requiredCapitalInputs";
import { AMOUNT_MAX_DIGITS, RATE_MAX_DIGITS } from "../calc/timeToTargetInputs";
import { Button } from "../ui/Button";
import { DigitInput } from "../ui/DigitInput";
import { RequiredCapitalResult } from "../ui/RequiredCapitalResult";
import { WaitingForCalculation } from "../ui/WaitingForCalculation";
import { Window } from "../ui/Window";
import { normalizeDigits } from "../utils/digits";
import { PROBLEM_MESSAGES } from "../utils/problemMessages";
import { isBelowFold } from "../utils/isBelowFold";

const EMPTY: RequiredCapitalFields = {
  annualDividendYield: "",
  targetMonthlyPassiveIncome: "",
};

const INPUTS: {
  name: RequiredCapitalField;
  id: string;
  label: string;
  maxDigits: number;
  prefix?: string;
  suffix?: string;
}[] = [
  {
    name: "annualDividendYield",
    id: "annual-dividend-yield",
    label: "Rendimento anual de dividendos",
    maxDigits: RATE_MAX_DIGITS,
    suffix: "%",
  },
  {
    name: "targetMonthlyPassiveIncome",
    id: "target-monthly-passive-income",
    label: "Renda passiva mensal desejada",
    maxDigits: AMOUNT_MAX_DIGITS,
    prefix: "R$",
  },
];

// UC-002 BR-006: the shareable link holds both inputs, each as its digits, and nothing else.
const linkValue = parseAsString.withOptions({ history: "replace" });
const LINK_KEYS = {
  annualDividendYield: linkValue,
  targetMonthlyPassiveIncome: linkValue,
};
const LINK_URL_KEYS = {
  annualDividendYield: "rendimento",
  targetMonthlyPassiveIncome: "renda",
};

type CalculatorState = {
  fields: RequiredCapitalFields;
  problems: RequiredCapitalProblems;
  result: bigint | null;
};

function calculate(
  fields: RawRequiredCapitalFields,
): Omit<CalculatorState, "fields"> {
  const check = checkRequiredCapitalInputs(fields);
  return check.ok
    ? { problems: {}, result: requiredCapital(check.value) }
    : { problems: check.problems, result: null };
}

// UC-002 BR-006: opening the link fills both inputs and calculates; an address with neither input is no link.
function openLink(link: RawRequiredCapitalFields): CalculatorState {
  if (Object.values(link).every((value) => value == null))
    return { fields: EMPTY, problems: {}, result: null };
  const { problems, result } = calculate(link);
  const fields = { ...EMPTY };
  for (const name of Object.keys(fields) as RequiredCapitalField[]) {
    const value = link[name];
    if (value != null && problems[name] !== "invalid")
      fields[name] = normalizeDigits(value);
  }
  return { fields, problems, result };
}

export function RequiredCapitalRoute() {
  const [link, setLink] = useQueryStates(LINK_KEYS, { urlKeys: LINK_URL_KEYS });
  const [{ fields, problems, result }, setState] = useState<CalculatorState>(
    () => openLink(link),
  );
  const resultWindow = useRef<HTMLDivElement>(null);

  // UC-002 BR-007: changing an input clears the shown required capital, its copy option and the shareable link.
  function change(name: RequiredCapitalField, digits: string) {
    if (result !== null) void setLink(null);
    setState((current) => ({
      fields: { ...current.fields, [name]: digits },
      problems: { ...current.problems, [name]: undefined },
      result: null,
    }));
  }

  // UC-002 BR-006: each request puts both inputs into the shareable link as entered, valid or not.
  function requestCalculation(event: FormEvent) {
    event.preventDefault();
    void setLink(fields);
    const calculation = calculate(fields);
    flushSync(() => setState({ fields, ...calculation }));
    const panel = resultWindow.current;
    if (
      calculation.result !== null &&
      panel &&
      isBelowFold(panel.getBoundingClientRect().top, window.innerHeight)
    )
      panel.scrollIntoView({ block: "start" });
  }

  return (
    <section className="calculator">
      <Window title="ENTRADA.DAT">
        <h2>Capital necessário</h2>
        <form noValidate onSubmit={requestCalculation}>
          {INPUTS.map(({ name, ...input }) => {
            const problem = problems[name];
            return (
              <DigitInput
                key={name}
                {...input}
                value={fields[name]}
                problem={problem && PROBLEM_MESSAGES[problem]}
                onChange={(digits) => change(name, digits)}
              />
            );
          })}
          <Button type="submit" variant="primary">
            Calcular <span aria-hidden="true">↵</span>
          </Button>
        </form>
      </Window>
      <Window title="RESULTADO.TXT" ref={resultWindow}>
        {result !== null ? (
          <RequiredCapitalResult requiredCapital={result} />
        ) : (
          <WaitingForCalculation />
        )}
      </Window>
    </section>
  );
}
