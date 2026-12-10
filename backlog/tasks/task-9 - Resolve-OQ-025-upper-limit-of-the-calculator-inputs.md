---
id: TASK-9
title: 'Resolve OQ-025: upper limit of the calculator inputs'
status: Done
assignee:
  - '@claude'
created_date: '2026-12-10T07:38:49Z'
updated_date: '2026-12-10T07:39:12Z'
labels:
  - docs
milestone: m-0
dependencies: []
references:
  - docs/open_questions.md
type: chore
ordinal: 9000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
OQ-025 was answered on 2026-12-10 while writing the entity model. Amounts may be at most R$ 9.999.999.999.999,99 (15 digits) and rates at most 99.999,99% (7 digits). That replaces 'No input has an upper limit' in UC-001 BR-001 and UC-002 BR-001 (formerly settled by OQ-012). The investor also decided that a field at its maximum ignores further typed digits, ignores a longer pasted value as a whole, and that a shareable-link value above the maximum is marked 'Valor inválido.'
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 UC-001 BR-001 and UC-002 BR-001 state the maximum of every input and what a field does at its maximum
- [x] #2 OQ-025 is Resolved, naming UC-001 BR-001 and UC-002 BR-001
- [x] #3 validate_use_case.py --strict passes on both use case files and spec_lint.py --questions reports no finding
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Rewrite BR-001 of UC-001 and UC-002 with the maximums and the at-maximum behavior.
2. Set OQ-025 Resolved.
3. Run the validator and the spec lint, then finalize.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Clarified with the investor: at its maximum a field ignores a further typed digit and ignores a longer pasted value as a whole; a shareable-link value above the maximum gets "Valor inválido." No new message. Verified: validate_use_case.py --strict on both files → 0 errors, 0 warnings; spec_lint.py --questions → clean; full lint → 0 errors, 0 warnings.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Replaced "No input has an upper limit" in UC-001 BR-001 and UC-002 BR-001: amounts are at most R$ 9.999.999.999.999,99 and rates at most 99.999,99%. A field at its maximum ignores further typed digits and ignores a longer paste as a whole; a shareable-link value above the maximum is marked "Valor inválido.". OQ-025 is Resolved. Validator and spec lint are clean. Follow-ups: FR-008 still lists only empty, non-numeric, negative and 0% yield as rejected (hand-off to /requirements); TASK-2 and TASK-5 have no acceptance criterion for the maximum yet.
<!-- SECTION:FINAL_SUMMARY:END -->
