import { createSerializer, parseAsString, useQueryStates } from "nuqs";
import { useOptimisticSearchParams } from "nuqs/adapters/react-router/v8";
import { useRef, useState, type FormEvent } from "react";
import { flushSync } from "react-dom";
import { useTranslation } from "react-i18next";
import { projection, type Projection } from "../calc/projection";
import { timeToTarget, type TimeToTarget } from "../calc/timeToTarget";
import {
  AMOUNT_MAX_DIGITS,
  checkTimeToTargetInputs,
  RATE_MAX_DIGITS,
  type InputProblems,
  type RawTimeToTargetFields,
  type TimeToTargetField,
  type TimeToTargetFields,
} from "../calc/timeToTargetInputs";
import { Button } from "../ui/Button";
import { Calculator } from "../ui/Calculator";
import { DigitInput } from "../ui/DigitInput";
import { Form } from "../ui/Form";
import { TimeToTargetResult } from "../ui/TimeToTargetResult";
import { WaitingForCalculation } from "../ui/WaitingForCalculation";
import { normalizeDigits } from "../utils/digits";
import { problemMessage } from "../utils/problemMessages";
import { isBelowFold } from "../utils/isBelowFold";

const EMPTY: TimeToTargetFields = {
  annualRate: "",
  target: "",
  monthlyInvestment: "",
  initialAmount: "",
};

const INPUTS: {
  name: TimeToTargetField;
  id: string;
  labelKey: string;
  maxDigits: number;
  prefix?: string;
  suffix?: string;
}[] = [
  {
    name: "annualRate",
    id: "annual-rate",
    labelKey: "timeToTarget.annualRate",
    maxDigits: RATE_MAX_DIGITS,
    suffix: "%",
  },
  {
    name: "target",
    id: "target",
    labelKey: "timeToTarget.target",
    maxDigits: AMOUNT_MAX_DIGITS,
    prefix: "R$",
  },
  {
    name: "monthlyInvestment",
    id: "monthly-investment",
    labelKey: "timeToTarget.monthlyInvestment",
    maxDigits: AMOUNT_MAX_DIGITS,
    prefix: "R$",
  },
  {
    name: "initialAmount",
    id: "initial-amount",
    labelKey: "timeToTarget.initialAmount",
    maxDigits: AMOUNT_MAX_DIGITS,
    prefix: "R$",
  },
];

// UC-001 BR-008: the page address holds the four inputs, each as its digits, under these keys.
const linkValue = parseAsString.withOptions({ history: "replace" });
const LINK_KEYS = {
  annualRate: linkValue,
  target: linkValue,
  monthlyInvestment: linkValue,
  initialAmount: linkValue,
};
const LINK_URL_KEYS = {
  annualRate: "taxa",
  target: "meta",
  monthlyInvestment: "aporte",
  initialAmount: "inicial",
};

type Calculation = {
  outcome: TimeToTarget;
  projection: Projection | null;
  target: number;
};

type CalculatorState = {
  fields: TimeToTargetFields;
  problems: InputProblems;
  result: Calculation | null;
};

// UC-001 steps 5–6 and A2: every input is checked against BR-001; only valid inputs give a time to target.
function calculate(
  fields: RawTimeToTargetFields,
): Omit<CalculatorState, "fields"> {
  const check = checkTimeToTargetInputs(fields);
  if (!check.ok) return { problems: check.problems, result: null };
  const outcome = timeToTarget(check.value);
  return {
    problems: {},
    result: {
      outcome,
      projection:
        outcome.kind === "months"
          ? projection(check.value, outcome.months)
          : null,
      target: check.value.target,
    },
  };
}

const serializeLink = createSerializer(LINK_KEYS, { urlKeys: LINK_URL_KEYS });

// UC-001 BR-008, BR-013: the shareable link is this page's address with the four inputs as entered, next to the
// inputs of the required-capital calculator that the address already holds, and nothing else.
function shareableLink(fields: TimeToTargetFields, search: URLSearchParams) {
  const query = serializeLink(search, fields);
  return {
    url: `${window.location.origin}${window.location.pathname}${query}`,
    query,
  };
}

// UC-001 BR-008, BR-014: (A1, A8) opening a shareable link, or returning from the other calculator, fills the four
// inputs from the page address and calculates without a request. An input that is missing or invalid in the address
// opens empty and marked. An address with none of the four inputs, also one that holds only the inputs of the
// required-capital calculator, is no link: the calculator opens empty.
function openLink(link: RawTimeToTargetFields): CalculatorState {
  if (Object.values(link).every((value) => value == null))
    return { fields: EMPTY, problems: {}, result: null };
  const { problems, result } = calculate(link);
  const fields = { ...EMPTY };
  for (const name of Object.keys(fields) as TimeToTargetField[]) {
    const value = link[name];
    if (value != null && problems[name] !== "invalid")
      fields[name] = normalizeDigits(value);
  }
  return { fields, problems, result };
}

export function TimeToTargetRoute() {
  const { t } = useTranslation();
  const [link, setLink] = useQueryStates(LINK_KEYS, { urlKeys: LINK_URL_KEYS });
  const [{ fields, problems, result }, setState] = useState<CalculatorState>(
    () => openLink(link),
  );
  const search = useOptimisticSearchParams();
  const resultWindow = useRef<HTMLDivElement>(null);

  function change(name: TimeToTargetField, digits: string) {
    // UC-001 BR-009, BR-014: (A5) changing an input while a result is shown clears the result only; the page address
    // keeps the inputs of the last calculation request until the next request.
    setState((current) => ({
      fields: { ...current.fields, [name]: digits },
      // A mark stays until the investor changes that input.
      problems: { ...current.problems, [name]: undefined },
      result: null,
    }));
  }

  // UC-001 steps 3–7: the investor requests the calculation.
  function requestCalculation(event: FormEvent) {
    event.preventDefault();
    // UC-001 BR-008: (step 4) before the check, the page address takes the four inputs as entered, valid or not.
    void setLink(fields);
    const calculation = calculate(fields);
    flushSync(() => setState({ fields, ...calculation }));
    const panel = resultWindow.current;
    if (
      calculation.result &&
      panel &&
      isBelowFold(panel.getBoundingClientRect().top, window.innerHeight)
    )
      panel.scrollIntoView({ block: "start" });
  }

  return (
    <Calculator
      title={t("timeToTarget.title")}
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
        result ? (
          <TimeToTargetResult
            result={result.outcome}
            projection={result.projection}
            target={result.target}
            {...shareableLink(fields, search)}
          />
        ) : (
          <WaitingForCalculation />
        )
      }
    />
  );
}
