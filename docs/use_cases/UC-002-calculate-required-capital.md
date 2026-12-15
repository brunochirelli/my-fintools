# Use Case: Calculate Required Capital

## Overview

**Use Case ID:** UC-002  
**Use Case Name:** Calculate Required Capital  
**Primary Actor:** Investor Planning for Retirement  
**Goal:** The investor learns how much capital is required to generate a target monthly passive income at a given annual dividend yield, so they can determine how much capital they need to accumulate.  
**Trigger:** The investor asks for the required capital, opens a shareable link of the required-capital calculator, or returns to the calculator from the time-to-target calculator.  
**Status:** Reviewed

**Requirements:** [FR-005, FR-007, FR-008, FR-009, FR-010, FR-014, FR-015, NFR-001, NFR-005, NFR-006, NFR-007, C-003, C-005, C-006](../requirements.md)  
**Layers:** UI

## Preconditions

_None._

## Main Success Scenario

1. The investor opens the required-capital calculator.
2. The investor enters the annual dividend yield and the target monthly passive income.
3. The investor requests the calculation.
4. The system makes the calculation available for sharing, preserving the parameters required to reproduce the same result (BR-006).
5. The system validates the supplied parameters against the calculation rules.
6. The system calculates the required capital (BR-002).
7. The system informs the investor of the required capital and communicates that the result is an estimate.

## Alternative Flows

### A1: Shareable Link Opened

**Trigger:** The investor opens a shareable link of the required-capital calculator (step 1)  
**Flow:**

1. The system retrieves the parameters associated with the shared calculation.
2. Use case continues at step 5.

### A2: Invalid Input

**Trigger:** One or both inputs break BR-001 (step 5)  
**Flow:**

1. The system informs the investor which parameters violate the calculation rules.
2. The system does not produce a result.
3. The investor corrects the invalid parameters.
4. Use case continues at step 3.

### A3: Copy Required Capital

**Trigger:** The investor copies the required capital (step 7)  
**Flow:**

1. The investor requests a copy of the required capital.
2. The system makes the required capital available for pasting elsewhere.
3. The system confirms that the value was copied (BR-005).
4. Use case ends.

### A4: Input Changed After a Result

**Trigger:** The investor changes an input while a required capital is shown (step 7)  
**Flow:**

1. The system invalidates the previous calculation.
2. The investor requests a new calculation.
3. Use case continues at step 4.

### A5: Required Capital Cannot Be Copied

**Trigger:** The clipboard refuses the required capital the investor asks to copy (step 7)  
**Flow:**

1. The system informs the investor that the value could not be copied (BR-005).
2. Use case ends.

### A6: Calculator Returned To

**Trigger:** The investor switches to the required-capital calculator, whose last calculation request the page address holds (step 1)  
**Flow:**

1. The system retrieves the inputs of the last calculation request of this calculator (BR-008).
2. Use case continues at step 5.

## Postconditions

### Success Postconditions

- The investor receives the required capital for the entered inputs, with the estimate notice.
- The calculation can be reproduced using the parameters associated with the shared calculation.
- The inputs of this calculation stay in the page address when the investor switches to the time-to-target calculator, so that returning shows the same required capital.

### Failure Postconditions

_None — the use case changes no data._

## Business Rules

### BR-001: Valid Inputs

Both inputs are required. They accept digits only and are formatted while the investor types, as in UC-001 BR-001: the target monthly passive income in reais ("500000" shows "5.000,00") and the annual dividend yield as a percentage ("600" shows "6,00%"). The annual dividend yield is greater than 0%. The target monthly passive income is greater than R$ 0,00. The target monthly passive income is at most R$ 9.999.999.999.999,99 (15 digits) and the annual dividend yield is at most 99.999,99% (7 digits); an input that holds its maximum number of digits ignores a further typed digit, and a pasted value replaces the whole value or, when its digits are more than the input takes, is ignored as a whole, as in UC-001 BR-001. The message at a marked input names the problem, with the texts of UC-001 BR-001: "Campo obrigatório." for an empty input, "Informe um valor maior que zero." for an annual dividend yield of 0% or a target monthly passive income of R$ 0,00, and "Valor inválido." for a value from a shareable link that is not a number, is negative, or is above its maximum (BR-006).

### BR-002: Required Capital

required capital = target monthly passive income × 12 ÷ annual dividend yield, with the annual dividend yield as a fraction (6% = 0.06).

### BR-003: Display of the Required Capital

The required capital is rounded to the nearest centavo, half up, and shown in the pt-BR format, e.g. "R$ 1.234.567,89".

### BR-004: Estimate Notice

Every required capital this use case shows is shown with the estimate notice, worded: "Estimativa com base nos valores informados, considerando rendimento de dividendos constante, sem inflação, impostos ou taxas. Não é recomendação de investimento." The notice names only the assumptions of this calculation; it differs from the notice of UC-001 BR-007, which also names the monthly investment.

### BR-005: Copied Value

The copied value is the required capital as shown, rounded to the centavo (BR-003), written with a decimal comma and without currency symbol or thousands separators, e.g. "1234567,89". It pastes as the target amount of UC-001 or as a number into a pt-BR spreadsheet. A required capital above R$ 9.999.999.999.999,99 is shown and copied all the same; the target amount of UC-001 ignores it when pasted (UC-001 BR-001). A successful copy is confirmed with "Valor copiado."; when the clipboard refuses, "Não foi possível copiar o valor." is shown in place of the confirmation and the required capital stays visible.

### BR-006: Shareable Link

Each time the investor requests a calculation, the shareable link takes the annual dividend yield and the target monthly passive income as entered, valid or not, next to the four inputs of the time-to-target calculator that it already holds (UC-001 BR-008), and nothing else. Opening the link fills both inputs and calculates the required capital without a further request by the investor. A link with a missing or invalid input opens with that input marked as in A2 and no result. When the address holds neither of the two inputs, because it is a first visit or holds only inputs of the time-to-target calculator, the calculator opens with empty inputs, nothing marked and no result (step 1).

### BR-007: Cleared Result

When the investor changes an input after a required capital is shown, the required capital and the option to copy it are cleared, and the shareable link keeps the inputs of the last calculation request until the next calculation request (BR-008). A required capital is never shown next to inputs it was not calculated from.

### BR-008: Last Calculation

The page address keeps the inputs of the last calculation request of each calculator, valid or not, when the investor switches from one calculator to the other (BR-006). Returning to this calculator fills its two inputs and calculates again without a further request by the investor (A6); an invalid input is marked as in A2 and no result is shown. Only a calculation request replaces the last calculation: an input the investor changed without a new request is not kept, so returning shows the inputs of the last calculation request, not the changed input. A calculator whose inputs the address does not hold opens as in BR-006.
