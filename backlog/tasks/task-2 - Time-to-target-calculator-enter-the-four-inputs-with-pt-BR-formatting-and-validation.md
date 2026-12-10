---
id: TASK-2
title: >-
  Time-to-target calculator: enter the four inputs with pt-BR formatting and
  validation
status: Done
assignee:
  - '@claude'
created_date: '2026-12-09T08:11:51Z'
updated_date: '2026-12-10T08:04:57Z'
labels:
  - UC-001
  - R1
milestone: m-0
dependencies:
  - TASK-1
documentation:
  - docs/use_cases/UC-001-calculate-time-to-target.md
  - docs/fintools.storymap.md
priority: high
type: feature
ordinal: 2000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Story map steps: 'Set the target amount', 'Enter what I have and what I'll invest monthly', 'Pick an interest rate I expect' (activity 'Find out when I'll get there', both investor types). Investors must be able to type and paste amounts naturally in reais, including a required capital copied from UC-002, and must never get a result from a wrong input (FR-008).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 UC-001 BR-001: all four inputs accept digits only and format while typing, last two digits as decimals (123456789 shows 1.234.567,89; 1250 shows 12,50%)
- [x] #2 UC-001 BR-001: pasting 1234567,89 into the target amount gives R$ 1.234.567,89; pasting 500000 gives R$ 5.000,00
- [x] #3 UC-001 A2: an empty input, a target amount of R$ 0,00, or a negative value is marked at its field with a message naming the problem, and no result is shown
- [x] #4 UC-001 A2: after the investor corrects the marked inputs and requests again, the calculation proceeds
- [x] #5 Usable at 360 CSS px without horizontal scrolling (NFR-005) and operable by keyboard with visible focus (NFR-006)
- [x] #6 Tests carry the UC-001 id and cover each BR-001 rule
- [x] #7 UC-001 BR-001: amounts stop at R$ 9.999.999.999.999,99 and the annual interest rate at 99.999,99%; at its maximum a field ignores a further typed digit and ignores a longer pasted value as a whole
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. src/calc: TDD the BR-001 input check (Zod 4): each field is a digit string; codes required / zero / invalid; max 15 digits for amounts, 7 for the rate; target > 0; values in integer centavos / hundredths of a percent
2. src/ui: pt-BR display of amounts (1.234.567,89) and rates (12,50) with R$ / % outside the field; digit-mask input: digits only, typed digit beyond max ignored, paste replaces whole value, paste with more digits than the input takes ignored
3. src/routes: time-to-target route (/tempo-ate-a-meta) with the four inputs and a Calcular request; marks each invalid input with the BR-001 message (A2), no result; corrected inputs proceed
4. Route integration tests (memory router + real calc + nuqs) named with UC-001; Tab order with user-event; responsive CSS + :focus-visible
5. Markers // UC-001 BR-001: above the enforcing code
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Built: src/calc/timeToTargetInputs.ts (Zod 4 BR-001 check → required / zero / invalid per field; values in centavos and hundredths of a percent; AMOUNT_MAX_DIGITS 15, RATE_MAX_DIGITS 7), src/ui/digits.ts + DigitInput.tsx (digit mask, R$ / % outside the field, paste replaces the whole value, over-long paste ignored), src/ui/problemMessages.ts, src/routes/TimeToTargetRoute.tsx at /tempo-ate-a-meta (index route redirects there), src/styles.css.
Defaults the spec does not state (for /open-questions): a mark clears when the investor changes that input; deleting a digit from R$ 0,00 empties the input; a paste with no digits empties the input (its other characters are dropped); the digit limit counts every pasted digit.
Verified: npm test 23 passed (calc 11, route 11, router 1); tsc -b clean; mutation check (removed the max-digit guards and paste handler) turns 4 route tests red. Real browser (Google Chrome via playwright-core from scratchpad, 360x800): no horizontal scroll empty, all marked, and at maximum values; first Tab focuses Taxa de juros anual with a 3px solid outline.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Time-to-target calculator inputs (UC-001 BR-001, A2): four digit-mask inputs formatted in pt-BR while typing, paste replacing the whole value, digit limits of 15 (amounts) and 7 (rate), and a request that marks each invalid input with the BR-001 message. The BR-001 check lives in src/calc as a Zod schema returning problem codes; the UI maps codes to messages.
Verified with 22 new tests (calc and route integration with real calc + nuqs), typecheck, and a real-browser check at 360 px (no horizontal scroll, visible focus).
Follow-ups: the defaults listed in the notes are not in the spec yet; the result itself arrives with TASK-3.
<!-- SECTION:FINAL_SUMMARY:END -->
