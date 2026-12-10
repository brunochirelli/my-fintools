---
id: TASK-4
title: 'Time-to-target calculator: shareable link and cleared result'
status: Done
assignee:
  - '@claude'
created_date: '2026-12-09T08:11:51Z'
updated_date: '2026-12-10T08:13:49Z'
labels:
  - UC-001
  - R1
milestone: m-0
dependencies:
  - TASK-3
documentation:
  - docs/use_cases/UC-001-calculate-time-to-target.md
priority: medium
type: feature
ordinal: 4000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Story map step: 'Share or keep the link' (activity 'Plan around the date'). Investors bookmark a calculation or send it to someone; because nothing is stored (C-005), the page address is the only place inputs persist. A result must never sit next to inputs it wasn't calculated from.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 UC-001 BR-008: each calculation request puts the four inputs, as entered, valid or not, and nothing else into the query string
- [x] #2 UC-001 A1: opening that address fills the inputs and shows the same result without a further request
- [x] #3 UC-001 BR-008: a link with a missing or invalid input opens with that input marked as in A2 and no result
- [x] #4 UC-001 A5/BR-009: changing any input after a result clears the result and the inputs in the address until the next calculation
- [x] #5 NFR-007: no network request carries an input or result other than the page address itself
- [x] #6 UC-001 BR-001/BR-008: a link value above its maximum (an amount over R$ 9.999.999.999.999,99 or a rate over 99.999,99%) opens marked "Valor inválido." with no result
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Route reads the four inputs from the query string (keys taxa, meta, aporte, inicial) once on opening: fills them, checks them (BR-001: a value with a non-digit character or too many digits is "Valor inválido."), and calculates without a request (A1); no key at all → empty, unmarked, no result
2. Each request writes the four inputs as entered (digits, valid or not) and nothing else before the check (BR-008)
3. A5/BR-009: changing an input while a result (time to target, A3, A4) is shown clears the result and the query string
4. NFR-007: <meta name="referrer" content="no-referrer"> in index.html so no subresource request carries the inputs in the Referer header; verify in dist/index.html and in a real browser
5. Route integration tests (memory router + nuqs) for each rule, named with UC-001
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Built: route reads the four inputs from the query string (keys taxa, meta, aporte, inicial) once on opening and calculates (A1); a missing value is "Campo obrigatório.", a value with a non-digit or too many digits opens empty and "Valor inválido."; an address with none of the keys opens empty and unmarked. Each request writes the four inputs as digits (empty as key=) via nuqs before the check (BR-008). Changing an input while a result is shown clears the result and the four keys (A5/BR-009); a dropped typed character is not a change (fixed after code review).
NFR-007: <meta name="referrer" content="no-referrer"> in index.html. Without it, Chrome sent the inputs in the Referer of 3 subresource requests; with it the production build sends none, and only the page request itself carries the inputs. Vite dev still leaks on /@vite/client (dev only, injected above the meta). Needs an ADR: the review flagged the referrer policy as an undecided architecture choice.
Interpretation (for /open-questions): BR-008 "and nothing else" is read as "the calculator writes nothing but the four inputs"; foreign query keys are left as they are (nuqs only manages its own keys, ADR-001).
Tests: window.location is synced to the memory router URL because nuqs reads and writes window.history.
Verified: npm test 73 passed; tsc -b; production build in Chrome (playwright-core from scratchpad): link opens with the result, invalid link values marked, 0 inputs in Referer.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Shareable link and cleared result for the time-to-target calculator (UC-001 A1, A5, BR-008, BR-009): the four inputs live in the query string as digits, are written on every request before the check, restore and recalculate on opening, and are cleared with the result when an input changes. NFR-007 is protected by a no-referrer policy in index.html, verified in a real browser against the production build.
Verified with route integration tests (memory router + nuqs + real calc) and a Chrome check.
Follow-ups: record the referrer policy in an ADR (/architecture-decision ADR-001); confirm the "nothing else" reading of BR-008 and the defaults in the notes with /open-questions.
<!-- SECTION:FINAL_SUMMARY:END -->
