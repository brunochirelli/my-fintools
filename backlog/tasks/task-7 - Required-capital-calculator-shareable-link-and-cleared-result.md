---
id: TASK-7
title: 'Required-capital calculator: shareable link and cleared result'
status: Done
assignee:
  - '@claude'
created_date: '2026-12-09T08:11:51Z'
updated_date: '2026-12-16T09:30:34Z'
labels:
  - UC-002
  - R2
milestone: m-1
dependencies:
  - TASK-6
documentation:
  - docs/use_cases/UC-002-calculate-required-capital.md
priority: medium
type: feature
ordinal: 7000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Story map step: 'Share or keep the link' (activity 'Plan around the date'). Same need as in UC-001: the page address is the only place inputs persist (C-005), and a result must never sit next to inputs it wasn't calculated from.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 UC-002 BR-006: each calculation request puts both inputs, as entered, valid or not, into the query string, next to the inputs of the time-to-target calculator that it already holds
- [x] #2 UC-002 A1: opening that address fills both inputs and shows the same required capital without a further request
- [x] #3 UC-002 BR-006: a link with a missing or invalid input opens with that input marked as in A2 and no result
- [x] #4 UC-002 A4/BR-007: changing any input after a result clears the required capital and the copy option, and leaves the inputs of the last calculation request in the address
- [x] #5 NFR-007: no network request carries an input or result other than the page address itself
- [x] #6 UC-002 BR-001/BR-006: a link value above its maximum (an income over R$ 9.999.999.999.999,99 or a yield over 99.999,99%) opens marked "Valor inválido." with no result
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Route reads and writes both inputs as digits in the query string (keys rendimento and renda) with nuqs, as UC-001 BR-008 does: written on each request before the check, restored and calculated on opening
2. Changing an input after a result clears the result, the copy option and both keys
3. Opening a calculator from the navigation starts it empty, also when it is already open
4. No tests in this run: /use-case-test UC-002 writes them

2026-12-16, design A chosen by the user (no new dependency): automated tests in src/calc/requiredCapital.test.ts (BR-002, BR-003, NFR-001; expected values from exact fractions, not from the module) and src/routes/RequiredCapitalRoute.test.tsx (main scenario, A1-A6, BR-001 to BR-008). The code exists, so each rule is broken on purpose once to see its test fail. The code changes only if a test finds a defect. Layout, focus visibility and network requests are checked in the browser at 1280 and 360 px.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Built: both inputs in the query string as digits (rendimento, renda), written before the check, restored on opening, cleared with the result. AppLayout remounts the calculator on each router navigation, so opening it from the navigation starts empty. Checked: npm run build; the 73 existing tests pass unedited; production build driven in Chrome at 360 px with a scratchpad script. No automated UC-002 tests exist yet, so no acceptance criterion is checked; next is /use-case-test UC-002.

2026-12-15: AC #1 and #4 rewritten at the user's request after FR-014 and FR-015 changed UC-002 BR-006 and BR-007 (the address keeps the last calculation request and holds the other calculator's inputs). Plan items 2 and 3 above describe the earlier behaviour (clear both keys on edit; open empty from the navigation); TASK-24 changes them.

2026-12-16 evidence: npm run check passes (136 tests, 41 of them new for UC-002); each rule was broken on purpose once and its test failed; all flows were driven in Chrome at 1280 and 360 px. No production code changed. AC #5 rests on the browser network log. Plan items 2 and 3 describe earlier behaviour that TASK-24 replaced: an edit leaves the address as it is, and returning to a calculator restores its last request.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
The page address holds the last calculation request, opening it calculates again, and changing an input clears the result but not the address. Automated tests now cover UC-002 A1, A4, BR-006 and BR-007. They found no defect. That no other request carries an input was checked in the browser only.
<!-- SECTION:FINAL_SUMMARY:END -->
