import { parseAsString, useQueryStates } from "nuqs";
import { useRef, useState, type FormEvent } from "react";
import { flushSync } from "react-dom";
import { useTranslation } from "react-i18next";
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
import { Calculator } from "../ui/Calculator";
import { DigitInput } from "../ui/DigitInput";
import { Form } from "../ui/Form";
import { RequiredCapitalResult } from "../ui/RequiredCapitalResult";
import { WaitingForCalculation } from "../ui/WaitingForCalculation";
import { normalizeDigits } from "../utils/digits";
import { problemMessage } from "../utils/problemMessages";
import { isBelowFold } from "../utils/isBelowFold";

const EMPTY: RequiredCapitalFields = {
  annualDividendYield: "",
  targetMonthlyPassiveIncome: "",
};

const INPUTS: {
  name: RequiredCapitalField;
  id: string;
  labelKey: string;
  maxDigits: number;
  prefix?: string;
  suffix?: string;
}[] = [
  {
    name: "annualDividendYield",
    id: "annual-dividend-yield",
    labelKey: "requiredCapital.annualDividendYield",
    maxDigits: RATE_MAX_DIGITS,
    suffix: "%",
  },
  {
    name: "targetMonthlyPassiveIncome",
    id: "target-monthly-passive-income",
    labelKey: "requiredCapital.targetMonthlyPassiveIncome",
    maxDigits: AMOUNT_MAX_DIGITS,
    prefix: "R$",
  },
];

// UC-002 BR-006: the page address holds both inputs, each as its digits, next to the inputs of the time-to-target
// calculator.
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

// UC-002 BR-006, BR-008: (A1, A6) opening a shareable link, or returning from the other calculator, fills both inputs
// from the page address and calculates; an address with neither input, also one that holds only the inputs of the
// time-to-target calculator, is no link: the calculator opens empty.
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
  const { t } = useTranslation();
  const [link, setLink] = useQueryStates(LINK_KEYS, { urlKeys: LINK_URL_KEYS });
  const [{ fields, problems, result }, setState] = useState<CalculatorState>(
    () => openLink(link),
  );
  const resultWindow = useRef<HTMLDivElement>(null);

  // UC-002 BR-007, BR-008: changing an input clears the shown required capital and its copy option; the page address
  // keeps the inputs of the last calculation request until the next request.
  function change(name: RequiredCapitalField, digits: string) {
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
    <Calculator
      title={t("requiredCapital.title")}
      resultRef={resultWindow}
      input={
        <Form onSubmit={requestCalculation}>
          {INPUTS.map(({ name, labelKey, ...input }) => {
            const problem = problems[name];
            return (
              <DigitInput
                key={name}
                {...input}
                label={t(labelKey)}
                value={fields[name]}
                problem={problem && problemMessage(problem, t)}
                onChange={(digits) => change(name, digits)}
              />
            );
          })}
          <Button type="submit" variant="primary">
            {t("form.calculate")} <span aria-hidden="true">↵</span>
          </Button>
        </Form>
      }
      result={
        result !== null ? (
          <RequiredCapitalResult requiredCapital={result} />
        ) : (
          <WaitingForCalculation />
        )
      }
    />
  );
}
