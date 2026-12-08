# Use Case: Calculate Required Capital

## Overview

**Use Case ID:** UC-002  
**Use Case Name:** Calculate Required Capital  
**Primary Actor:** Investor Planning for Retirement  
**Goal:** The investor learns the required capital that pays a target monthly passive income at a given annual dividend yield, so that they know how much capital they must accumulate.  
**Trigger:** The investor asks for the required capital.  
**Status:** Draft  

**Requirements:** [FR-005, FR-006, FR-007, FR-008, NFR-001, NFR-005, NFR-006, NFR-007, C-003, C-005, C-006](../requirements.md)

## Preconditions

- The required-capital calculator is open in the investor's browser.

## Main Success Scenario

1. The investor enters the annual dividend yield and the target monthly passive income.
2. The investor requests the calculation.
3. The system checks both inputs against BR-001.
4. The system calculates the required capital (BR-002).
5. The system shows the required capital (BR-003), together with the estimate notice (BR-004), and offers to transfer it to the time-to-target calculator.

## Alternative Flows

### A1: Invalid Input

**Trigger:** One or both inputs break BR-001 (step 3)  
**Flow:**

1. The system marks each invalid input at its field with a message that names the problem.
2. The system shows no required capital.
3. The investor corrects the marked inputs.
4. Use case continues at step 2.

### A2: Transfer Required Capital

**Trigger:** The investor chooses to transfer the required capital (step 5)  
**Flow:**

1. The system opens the time-to-target calculator with its target amount pre-filled with the required capital as shown (BR-005).
2. Use case ends; the investor continues with UC-001.

## Postconditions

### Success Postconditions

- The investor sees the required capital for the entered inputs, with the estimate notice.

### Failure Postconditions

_None — the use case changes no data._

## Business Rules

### BR-001: Valid Inputs

Both inputs are required and numeric. The annual dividend yield is a percentage greater than 0% with at most 2 decimal places. The target monthly passive income is greater than R$ 0,00 with at most 2 decimal places. No input has an upper limit.

### BR-002: Required Capital

required capital = target monthly passive income × 12 ÷ annual dividend yield, with the annual dividend yield as a fraction (6% = 0.06).

### BR-003: Display of the Required Capital

The required capital is rounded to the nearest centavo, half up, and shown in the pt-BR format, e.g. "R$ 1.234.567,89".

### BR-004: Estimate Notice

Every required capital this use case shows is shown with the estimate notice.

### BR-005: Transferred Value

The value transferred to the time-to-target calculator is the required capital as shown, rounded to the centavo (BR-003). It only pre-fills the target amount; the investor can change it in UC-001 (UC-001 BR-008).
