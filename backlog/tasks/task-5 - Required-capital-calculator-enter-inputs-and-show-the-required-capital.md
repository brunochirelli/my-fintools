---
id: TASK-5
title: 'Required-capital calculator: enter inputs and show the required capital'
status: In Progress
assignee:
  - '@claude'
created_date: '2026-12-09T08:11:51Z'
updated_date: '2026-12-12T11:37:27Z'
labels:
  - UC-002
  - R2
milestone: m-1
dependencies:
  - TASK-1
documentation:
  - docs/use_cases/UC-002-calculate-required-capital.md
  - docs/fintools.storymap.md
priority: high
type: feature
ordinal: 5000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Story map steps: 'Decide the monthly income I want', 'Pick a dividend yield I believe in', 'See the capital I need' (activity 'Work out how much I need', retirement investor). Retirement investors start from an income goal, not an amount; this calculator turns the goal into the capital they must accumulate. Must match the reference spreadsheet to the centavo (NFR-001).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 UC-002 BR-001: both inputs accept digits only and format while typing (500000 shows 5.000,00; 600 shows 6,00%)
- [ ] #2 UC-002 A2: an empty input, a yield of 0% or an income of R$ 0,00 is marked at its field with a message naming the problem, and no result is shown
- [ ] #3 UC-002 BR-002/BR-003: required capital = income x 12 / yield, rounded half up to the centavo and shown as R$ 1.234.567,89
- [ ] #4 UC-002 BR-004: the required capital is shown with the estimate notice
- [ ] #5 NFR-001: tests reproduce every reference spreadsheet case to R$ 0,01
- [ ] #6 Usable at 360 CSS px without horizontal scrolling (NFR-005) and operable by keyboard with visible focus (NFR-006)
- [ ] #7 UC-002 BR-001: the target monthly passive income stops at R$ 9.999.999.999.999,99 and the annual dividend yield at 99.999,99%; at its maximum a field ignores a further typed digit and ignores a longer pasted value as a whole
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. src/calc: Zod schema for annualDividendYield and targetMonthlyPassiveIncome (required, digits only, at most 7/15 digits, greater than 0), sharing the digit schema and limits of UC-001
2. src/calc: required capital in whole centavos with BigInt, rounded half up (results reach about 1.2e20 centavos, beyond the exact range of Number)
3. src/ui: RequiredCapitalResult shows R$ 1.234.567,89 with the estimate notice of UC-002 BR-004
4. src/routes: RequiredCapitalRoute at /capital-necessario; route table entry; navigation between the calculators in src/layout
5. No tests in this run: /use-case-test UC-002 writes them
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Built: src/calc/requiredCapitalInputs.ts and requiredCapital.ts (BigInt centavos, half up), RequiredCapitalResult, RequiredCapitalRoute at /capital-necessario, navigation between the calculators below the content (a header navigation would precede the form in the Tab order that the UC-001 test fixes). Checked: npm run build; the 73 existing tests pass unedited; production build driven in Chrome at 360 px with a scratchpad script. No automated UC-002 tests exist yet, so no acceptance criterion is checked; next is /use-case-test UC-002. AC #5 still names the reference spreadsheet; NFR-001 now names the reference formula, so the wording needs the same change TASK-3 AC #7 had.

TASK-11 moved the navigation to the header and updated the UC-001 Tab-order test to expect the two menu links first. Do not move it back below the content for that test.
<!-- SECTION:NOTES:END -->
