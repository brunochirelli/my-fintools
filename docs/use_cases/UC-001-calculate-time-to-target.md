# Use Case: Calculate Time to Target

## Overview

**Use Case ID:** UC-001  
**Use Case Name:** Calculate Time to Target  
**Primary Actor:** Investor Saving for an Asset, Investor Planning for Retirement  
**Goal:** The investor learns how many months it takes to reach a target amount at a given annual interest rate, monthly investment and initial amount, so that they can plan around that date.  
**Trigger:** The investor asks for the time to target, opens a shareable link of the time-to-target calculator, or returns to the calculator from the required-capital calculator.  
**Status:** Approved

**Requirements:** [FR-001, FR-002, FR-003, FR-004, FR-007, FR-008, FR-010, FR-011, FR-012, FR-013, FR-014, FR-015, NFR-002, NFR-005, NFR-006, NFR-007, C-003, C-005, C-006](../requirements.md)  
**Layers:** UI

## Preconditions

_None._

## Main Success Scenario

1. The investor provides the annual interest rate, target amount, monthly investment and initial amount.
2. The investor requests the estimated time to reach the target.
3. The system validates the supplied parameters against the calculation rules.
4. The system calculates the estimated time required to reach the target amount.
5. The system informs the investor of the estimated time and communicates that the result is an estimate.
6. The system shows how much of the invested amount at the time to target is own money and how much is interest earned.
7. The system shows the invested amount at five points up to the time to target.

## Alternative Flows

### A1: Shareable Link Opened

**Trigger:** The investor opens a shareable link of the time-to-target calculator (step 1)  
**Flow:**

1. The system retrieves the parameters associated with the shared calculation.
2. Use case continues at step 3.

### A2: Invalid Input

**Trigger:** One or more inputs break BR-001 (step 3)  
**Flow:**

1. The system informs the investor which parameters violate the calculation rules.
2. The system does not produce a result.
3. The investor corrects the invalid parameters.
4. Use case continues at step 2.

### A3: Target Already Reached

**Trigger:** The initial amount is equal to or greater than the target amount (step 4)  
**Flow:**

1. The system informs the investor that the target has already been reached.
2. Use case ends.

### A4: Target Not Reached Within the Calculation Horizon

**Trigger:** The invested amount does not reach the target amount within the calculation horizon (step 4)  
**Flow:**

1. The system informs the investor that the target cannot be reached within the 100-year calculation horizon.
2. Use case ends.

### A5: Input Changed After a Result

**Trigger:** The investor changes an input while a result is shown (step 7)  
**Flow:**

1. The system clears the result (BR-009).
2. Use case continues at step 2.

### A6: Shareable Link Copied

**Trigger:** The investor asks to copy the shareable link while a result is shown (step 7)  
**Flow:**

1. The system places the shareable link on the investor's clipboard and confirms it (BR-013).
2. Use case ends.

### A7: Shareable Link Cannot Be Copied

**Trigger:** The clipboard refuses the shareable link the investor asks to copy (step 7)  
**Flow:**

1. The system informs the investor that the link could not be copied (BR-013).
2. Use case ends.

### A8: Calculator Returned To

**Trigger:** The investor switches to the time-to-target calculator, whose last calculation request the page address holds (step 1)  
**Flow:**

1. The system retrieves the inputs of the last calculation request of this calculator (BR-014).
2. Use case continues at step 3.

## Postconditions

### Success Postconditions

- The investor sees the time to target for the entered inputs in years and months and as total months, with the estimate notice.
- For a time to target of 1 to 1,200 months, the investor also sees the own money, the interest earned and the invested amount at the points up to the time to target.
- The shareable link holds the inputs of this calculation, so that opening it shows the same time to target.
- The inputs of this calculation stay in the page address when the investor switches to the required-capital calculator, so that returning shows the same time to target.

### Failure Postconditions

_None — the use case changes no data._

## Business Rules

### BR-001: Valid Inputs

All four inputs are required.

Every input accepts digits only and is formatted while the investor types, with the last two digits as the decimal places: amounts in reais ("123456789" shows "1.234.567,89") and the annual interest rate as a percentage ("1250" shows "12,50%").

Any other character typed is dropped.

A pasted value replaces the whole value of the input, whatever the input held before: its other characters are dropped, and its last two digits are always the decimal places, so a copied required capital (UC-002 BR-005) pastes as the target amount, and a pasted "500000" becomes R$ 5.000,00.

The annual interest rate is 0% or more. The target amount is greater than R$ 0,00.

The monthly investment and the initial amount are R$ 0,00 or more. Every amount is at most R$ 9.999.999.999.999,99 (15 digits) and the annual interest rate is at most 99.999,99% (7 digits).

An input that holds its maximum number of digits ignores a further typed digit, and a pasted value whose digits alone are more than the input takes is ignored as a whole: the input keeps its value.

The message at a marked input names the problem: "Campo obrigatório." for an empty input, "Informe um valor maior que zero." for a target amount of R$ 0,00, and "Valor inválido." for a value from a shareable link that is not a number or is negative (it holds a character other than a digit) or is above its maximum (it holds more digits than its input takes) (BR-008).

### BR-002: Monthly Interest Rate

monthly interest rate = (1 + annual interest rate)^(1/12) − 1, with the annual interest rate as a fraction (12% = 0.12).

### BR-003: Time to Target

The invested amount starts at the initial amount at month 0. At the end of each month n, the invested amount becomes the previous invested amount × (1 + monthly interest rate) + monthly investment. The time to target is the smallest whole number of months n at whose end the invested amount is equal to or greater than the target amount. Intermediate amounts are not rounded.

### BR-004: Target Already Reached

When the initial amount is equal to or greater than the target amount, the time to target is 0 months, shown as "0 meses".

### BR-005: Calculation Horizon

The calculation horizon is 1,200 months (100 years). When the invested amount does not reach the target amount by the end of month 1,200, no time to target is shown. A time to target of exactly 1,200 months is shown.

### BR-006: Display of the Time to Target

Years are the time to target divided by 12, rounded down; months are the remainder. Both are shown in the current language (UC-003 BR-001) with singular and plural forms, followed by the total months; in Portuguese (Brazil), e.g. "12 anos e 3 meses (147 meses)" or "1 ano e 1 mês (13 meses)". A part that is 0 is left out ("2 anos (24 meses)"). A time to target under 12 months is shown as months only, without the total ("5 meses"). A time to target of 0 months follows BR-004. The English forms are in UC-003 BR-008.

### BR-007: Estimate Notice

Every result of this use case — a time to target, an already reached target, or a target not reached within the calculation horizon — is shown with the estimate notice, worded: "Estimativa com base nos valores informados, considerando taxa e aporte mensal constantes, sem inflação, impostos ou taxas. Não é recomendação de investimento."

### BR-008: Shareable Link

Each time the investor requests a calculation, the shareable link takes the annual interest rate, the target amount, the monthly investment and the initial amount as entered, valid or not, next to the two inputs of the required-capital calculator that it already holds (UC-002 BR-006), and nothing else. Each value is held as the digits of its input, without thousands separators, decimal separator, currency symbol or percent sign, with the last two digits as the decimal places as in BR-001: R$ 5.000,00 is held as "500000" and 12,50% as "1250". Opening the link fills the four inputs and calculates without a further request by the investor. A link with a missing or invalid input opens with that input marked as in A2 and no result. When the address holds none of the four inputs, because it is a first visit or holds only inputs of the required-capital calculator, the calculator opens with empty inputs, nothing marked and no result (step 1).

### BR-009: Cleared Result

When the investor changes an input after a result is shown — a time to target, an already reached target, or a target not reached within the calculation horizon — the result is cleared and the shareable link keeps the inputs of the last calculation request until the next calculation request (BR-014). A result is never shown next to inputs it was not calculated from, and earlier results are not kept for comparison: the calculator shows one result at a time.

### BR-010: Target Amount

The investor enters the target amount from their own estimate. The system does not derive it from an asset price, a down payment or inflation. The investor planning for retirement can paste the required capital of UC-002 as the target amount (BR-001).

### BR-011: Own Money and Interest Earned

For a time to target of n months, the own money is the initial amount + monthly investment × n, and the interest earned is the invested amount at month n (BR-003) minus the own money. Both are shown to the centavo, labelled "Você investe" and "Juros", with a bar that shows their shares of the invested amount at month n. An already reached target and a target not reached within the calculation horizon show neither.

### BR-012: Points up to the Time to Target

Under the heading "No caminho", point k of 5 is at month k × time to target ÷ 5, rounded to the nearest month, so the fifth point is the time to target itself. A month that is 0 or repeats an earlier point is left out, which happens only for a time to target under 5 months. Each point shows its time in years and months as in BR-006, without the total months ("3 anos", "2 anos e 5 meses", "11 meses"), the invested amount at that month (BR-003) rounded to the nearest real ("R$ 149.568"), and a bar that shows that amount as a share of the target amount, full from the target amount on. The fifth point is highlighted. An already reached target and a target not reached within the calculation horizon show no points.

### BR-013: Copying the Shareable Link

Every result is offered with the action "Copiar link deste cálculo", and the query string of the shareable link (BR-008), which also holds the inputs of the required-capital calculator, is shown with it. Copying places the whole page address on the clipboard and shows "Link copiado.". When the clipboard refuses, "Não foi possível copiar o link." is shown.

### BR-014: Last Calculation

The page address keeps the inputs of the last calculation request of each calculator, valid or not, when the investor switches from one calculator to the other (BR-008). Returning to this calculator fills its four inputs and calculates again without a further request by the investor (A8); an invalid input is marked as in A2 and no result is shown. Only a calculation request replaces the last calculation: an input the investor changed without a new request is not kept, so returning shows the inputs of the last calculation request, not the changed input. A calculator whose inputs the address does not hold opens as in BR-008.
