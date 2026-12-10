# Use Case: Calculate Time to Target

## Overview

**Use Case ID:** UC-001  
**Use Case Name:** Calculate Time to Target  
**Primary Actor:** Investor Saving for an Asset, Investor Planning for Retirement  
**Goal:** The investor learns how many months it takes to reach a target amount at a given annual interest rate, monthly investment and initial amount, so that they can plan around that date.  
**Trigger:** The investor asks for the time to target, or opens a shareable link of the time-to-target calculator.  
**Status:** Draft

**Requirements:** [FR-001, FR-002, FR-003, FR-004, FR-007, FR-008, FR-010, NFR-002, NFR-005, NFR-006, NFR-007, C-003, C-005, C-006](../requirements.md)  
**Layers:** UI

## Preconditions

_None._

## Main Success Scenario

1. The investor opens the time-to-target calculator.
2. The investor enters the annual interest rate, the target amount (BR-010), the monthly investment and the initial amount.
3. The investor requests the calculation.
4. The system puts the four inputs into the page address (BR-008).
5. The system checks every input against BR-001.
6. The system converts the annual interest rate to the monthly interest rate (BR-002) and calculates the time to target (BR-003).
7. The system shows the time to target in years and months and as total months (BR-006), together with the estimate notice (BR-007).

## Alternative Flows

### A1: Shareable Link Opened

**Trigger:** The investor opens a shareable link of the time-to-target calculator (step 1)  
**Flow:**

1. The system fills the four inputs from the page address (BR-008).
2. Use case continues at step 5.

### A2: Invalid Input

**Trigger:** One or more inputs break BR-001 (step 5)  
**Flow:**

1. The system marks each invalid input at its field with a message that names the problem.
2. The system shows no time to target; the page address keeps the inputs as entered (BR-008).
3. The investor corrects the marked inputs.
4. Use case continues at step 3.

### A3: Target Already Reached

**Trigger:** The initial amount is equal to or greater than the target amount (step 6)  
**Flow:**

1. The system shows a time to target of "0 meses" and states that the investor already holds the target amount (BR-004), together with the estimate notice (BR-007).
2. Use case ends.

### A4: Target Not Reached Within the Calculation Horizon

**Trigger:** The invested amount does not reach the target amount within the calculation horizon (step 6)  
**Flow:**

1. The system states that the target amount is not reached within 100 years and shows no time to target (BR-005), together with the estimate notice (BR-007).
2. Use case ends.

### A5: Input Changed After a Result

**Trigger:** The investor changes an input while a result is shown (step 7)  
**Flow:**

1. The system clears the result and the inputs from the page address (BR-009).
2. Use case continues at step 3.

## Postconditions

### Success Postconditions

- The investor sees the time to target for the entered inputs in years and months and as total months, with the estimate notice.
- The page address holds the inputs of this calculation, so that opening it shows the same time to target.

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

Years are the time to target divided by 12, rounded down; months are the remainder. Both are shown in Portuguese (Brazil) with singular and plural forms, followed by the total months, e.g. "12 anos e 3 meses (147 meses)" or "1 ano e 1 mês (13 meses)". A part that is 0 is left out ("2 anos (24 meses)"). A time to target under 12 months is shown as months only, without the total ("5 meses"). A time to target of 0 months follows BR-004.

### BR-007: Estimate Notice

Every result of this use case — a time to target, an already reached target, or a target not reached within the calculation horizon — is shown with the estimate notice, worded: "Estimativa com base nos valores informados, considerando taxa e aporte mensal constantes, sem inflação, impostos ou taxas. Não é recomendação de investimento."

### BR-008: Shareable Link

Each time the investor requests a calculation, before the inputs are checked, the query string of the page address takes the annual interest rate, the target amount, the monthly investment and the initial amount as entered, valid or not, and nothing else. Each value is held as the digits of its input, without thousands separators, decimal separator, currency symbol or percent sign, with the last two digits as the decimal places as in BR-001: R$ 5.000,00 is held as "500000" and 12,50% as "1250". Opening that address fills the four inputs and calculates without a further request by the investor. A link with a missing or invalid input opens with that input marked as in A2 and no result. A page address that holds none of the four inputs is not a shareable link: the calculator opens with empty inputs, nothing marked and no result (step 1).

### BR-009: Cleared Result

When the investor changes an input after a result is shown — a time to target, an already reached target, or a target not reached within the calculation horizon — the result and the inputs in the page address are cleared until the next calculation. A result is never shown next to inputs it was not calculated from, and earlier results are not kept for comparison: the calculator shows one result at a time.

### BR-010: Target Amount

The investor enters the target amount from their own estimate. The system does not derive it from an asset price, a down payment or inflation. The investor planning for retirement can paste the required capital of UC-002 as the target amount (BR-001).
