---
id: TASK-6
title: 'Required-capital calculator: copy the required capital for the time calculator'
status: In Progress
assignee:
  - '@claude'
created_date: '2026-12-09T08:11:51Z'
updated_date: '2026-12-12T10:06:40Z'
labels:
  - UC-002
  - R2
milestone: m-1
dependencies:
  - TASK-5
  - TASK-2
documentation:
  - docs/use_cases/UC-002-calculate-required-capital.md
priority: high
type: feature
ordinal: 6000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Story map step: 'Carry the amount to the time calculator'. This is the seam between the two calculators and the riskiest step for the under-a-minute goal: assumption A1 in the story map says retirement investors will copy the amount and paste it as the target. One-click transfer (FR-006) was rejected in favour of copy (FR-009).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 UC-002 A3/BR-005: one click copies the required capital as shown, with a decimal comma and no currency symbol or thousands separators (e.g. 1234567,89)
- [ ] #2 UC-002 A3: the system confirms that the value was copied
- [ ] #3 Pasting the copied value into the UC-001 target amount yields the same amount (UC-001 BR-001)
- [ ] #4 The copy option is operable by keyboard (NFR-006)
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. src/utils: the copied text (decimal comma, no currency symbol, no thousands separators) from the same centavos as the shown value
2. src/ui: copy button next to the result; confirms with "Valor copiado." and reports a failed copy with "Não foi possível copiar o valor." (OQ-026, OQ-027)
3. No tests in this run: /use-case-test UC-002 writes them
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Built: CopyButton and copiedRequiredCapitalText; wording and failed copy per OQ-026 and OQ-027, values above the UC-001 maximum per OQ-028. Checked: npm run build; the 73 existing tests pass unedited; production build driven in Chrome at 360 px with a scratchpad script. No automated UC-002 tests exist yet, so no acceptance criterion is checked; next is /use-case-test UC-002.
<!-- SECTION:NOTES:END -->
