---
id: TASK-8
title: Write the entity model
status: Done
assignee:
  - '@claude'
created_date: '2026-12-10T07:35:09Z'
updated_date: '2026-12-10T07:36:11Z'
labels:
  - docs
milestone: m-0
dependencies: []
references:
  - docs/requirements.md
  - docs/architecture/stack.md
type: chore
ordinal: 8000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The AIUP Elaboration phase expects docs/entity_model.md, and /next and /spec-review report it as missing. Fintools stores no investor data: there is no backend, no browser storage, and the only state is the query string of each calculator's shareable link (C-004, C-005, NFR-007, ADR-001). The investor decided (2026-12-10) that the model holds no entities, so the document records that there are none and explains why, instead of modelling the transient calculator inputs.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 docs/entity_model.md exists with the AIUP structure: a title, an Entity Relationship Diagram section, and no entity sections
- [x] #2 The document states that Fintools has no persistent entities and names the requirements that rule them out (C-004, C-005, NFR-007, FR-010)
- [x] #3 spec_lint.py --docs docs reports no finding caused by docs/entity_model.md
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Write docs/entity_model.md: title, sentence that no entities exist and why, empty erDiagram.
2. Run the full spec lint and the open-questions check.
3. Finalize the task.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Clarified with the investor: model scope = no entities (chosen over modelling the two calculator input sets); precision 15,2 for amounts and 7,2 for rates was also chosen but has no cell to land in while there are no entities. Verified: spec_lint.py --docs docs → 0 errors, 0 warnings, no finding in docs/entity_model.md. No open question written (no default was taken).

Recorded the precision answer as OQ-025 (Answered, element UC-001 BR-001, applies to UC-002 BR-001). It conflicts with "No input has an upper limit", so /use-case-spec must resolve it. Full lint now shows the expected OQ_UNRESOLVED warning for OQ-025, and no finding in docs/entity_model.md.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Added docs/entity_model.md. It states that Fintools has no persistent entities (C-004, C-005, NFR-007) and that the only state is each calculator's shareable-link query string (FR-010); the input rules stay in UC-001 BR-001/BR-008 and UC-002 BR-001/BR-006. The ER diagram is an empty erDiagram. The spec lint reports nothing for the entity model. Follow-up: the chosen input precision (amounts 15,2, rates 7,2, precision ceiling as upper limit) is recorded as OQ-025 (Answered) and must be resolved into UC-001/UC-002 BR-001 with /use-case-spec, because it replaces "No input has an upper limit".
<!-- SECTION:FINAL_SUMMARY:END -->
