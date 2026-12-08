# Use Case: Calculate Time to Target

## Overview

**Use Case ID:** UC-001  
**Use Case Name:** Calculate Time to Target  
**Primary Actor:** Investor Saving for an Asset, Investor Planning for Retirement  
**Goal:** The investor learns how many months it takes to reach a target amount at a given annual interest rate, monthly investment and initial amount, so that they can plan around that date.  
**Trigger:** The investor asks for the time to target, or transfers the required capital from UC-002.  
**Status:** Draft  

**Requirements:** [FR-001, FR-002, FR-003, FR-004, FR-007, FR-008, NFR-002, NFR-005, NFR-006, NFR-007, C-003, C-005, C-006](../requirements.md)

## Preconditions

- The time-to-target calculator is open in the investor's browser.

## Main Success Scenario

1. The investor enters the annual interest rate, the target amount, the monthly investment and the initial amount.
2. The investor requests the calculation.
3. The system checks every input against BR-001.
4. The system converts the annual interest rate to the monthly interest rate (BR-002) and calculates the time to target (BR-003).
5. The system shows the time to target in years and months and as total months (BR-006), together with the estimate notice (BR-007).

## Alternative Flows

### A1: Target Amount Transferred from UC-002

**Trigger:** The investor transferred the required capital from UC-002 (step 1)  
**Flow:**

1. The system pre-fills the target amount with the transferred required capital and keeps the other inputs the investor already entered (BR-008).
2. The investor enters the missing inputs and may change any input, the transferred target amount included.
3. Use case continues at step 2.

### A2: Invalid Input

**Trigger:** One or more inputs break BR-001 (step 3)  
**Flow:**

1. The system marks each invalid input at its field with a message that names the problem.
2. The system shows no time to target.
3. The investor corrects the marked inputs.
4. Use case continues at step 2.

### A3: Target Already Reached

**Trigger:** The initial amount is equal to or greater than the target amount (step 4)  
**Flow:**

1. The system shows a time to target of 0 months and states that the investor already holds the target amount (BR-004), together with the estimate notice (BR-007).
2. Use case ends.

### A4: Target Not Reached Within the Calculation Horizon

**Trigger:** The invested amount does not reach the target amount within the calculation horizon (step 4)  
**Flow:**

1. The system states that the target amount is not reached within 100 years and shows no time to target (BR-005), together with the estimate notice (BR-007).
2. Use case ends.

## Postconditions

### Success Postconditions

- The investor sees the time to target for the entered inputs in years and months and as total months, with the estimate notice.

### Failure Postconditions

_None — the use case changes no data._

## Business Rules

### BR-001: Valid Inputs

All four inputs are required and numeric. The annual interest rate is a percentage of 0% or more with at most 2 decimal places. The target amount is greater than R$ 0,00. The monthly investment and the initial amount are R$ 0,00 or more. Every amount has at most 2 decimal places.

### BR-002: Monthly Interest Rate

monthly interest rate = (1 + annual interest rate)^(1/12) − 1, with the annual interest rate as a fraction (12% = 0.12).

### BR-003: Time to Target

The invested amount starts at the initial amount at month 0. At the end of each month n, the invested amount becomes the previous invested amount × (1 + monthly interest rate) + monthly investment. The time to target is the smallest whole number of months n at whose end the invested amount is equal to or greater than the target amount. Intermediate amounts are not rounded.

### BR-004: Target Already Reached

When the initial amount is equal to or greater than the target amount, the time to target is 0 months.

### BR-005: Calculation Horizon

The calculation horizon is 1,200 months (100 years). When the invested amount does not reach the target amount by the end of month 1,200, no time to target is shown. A time to target of exactly 1,200 months is shown.

### BR-006: Display of the Time to Target

Years are the time to target divided by 12, rounded down; months are the remainder. Both are shown in Portuguese (Brazil) with singular and plural forms, followed by the total months, e.g. "12 anos e 3 meses (147 meses)" or "1 ano e 1 mês (13 meses)". A part that is 0 is left out ("2 anos (24 meses)"). A time to target under 12 months is shown as months only, without the total ("5 meses"). A time to target of 0 months follows A3.

### BR-007: Estimate Notice

Every result of this use case — a time to target, an already reached target, or a target not reached within the calculation horizon — is shown with the estimate notice.

### BR-008: Transferred Target Amount

The transferred required capital only pre-fills the target amount. The investor can change it, like every other input, at any time before or after a calculation.
