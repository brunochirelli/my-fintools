---
id: TASK-10
title: Align FR-008 with the input limits of the use cases
status: Done
assignee:
  - '@claude'
created_date: '2026-12-10T07:41:39Z'
updated_date: '2026-12-10T07:41:47Z'
labels:
  - docs
milestone: m-0
dependencies: []
references:
  - docs/requirements.md
type: chore
ordinal: 10000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
OQ-025 (resolved 2026-12-10) gave every calculator input a maximum: amounts R$ 9.999.999.999.999,99, rates 99.999,99%. A shareable-link value above it is marked 'Valor inválido.'. FR-008 still lists only empty, non-numeric and negative inputs and a 0% annual dividend yield as rejected, and it also misses the zero target amount and zero target monthly passive income that UC-001 BR-001 and UC-002 BR-001 reject.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 FR-008 names an input above its maximum and a zero in an input that must be greater than zero as rejected, still in user-story form
- [x] #2 spec_lint.py --docs docs reports no error or warning
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Rewrite the FR-008 user story.
2. Keep statuses (use cases are Draft, so FRs stay Open).
3. Run the spec lint, then finalize.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Verified: spec_lint.py --docs docs → 0 errors, 0 warnings (6 infos about whole-system requirements, unchanged). Both use cases are Draft, so FR statuses stay Open. No NFR or constraint changed, so no ADR is affected. No glossary change.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
FR-008 now also rejects an input above its maximum (R$ 9.999.999.999.999,99 for an amount, 99.999,99% for a rate) and a zero in an input that must be greater than zero (target amount, annual dividend yield, target monthly passive income). That matches UC-001 BR-001 and UC-002 BR-001. The row keeps its user-story form; the spec lint is clean.
<!-- SECTION:FINAL_SUMMARY:END -->
