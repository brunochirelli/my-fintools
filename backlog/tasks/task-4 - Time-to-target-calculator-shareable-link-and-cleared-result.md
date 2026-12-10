---
id: TASK-4
title: 'Time-to-target calculator: shareable link and cleared result'
status: To Do
assignee: []
created_date: '2026-12-09T08:11:51Z'
updated_date: '2026-12-10T07:40:41Z'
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
- [ ] #1 UC-001 BR-008: each calculation request puts the four inputs, as entered, valid or not, and nothing else into the query string
- [ ] #2 UC-001 A1: opening that address fills the inputs and shows the same result without a further request
- [ ] #3 UC-001 BR-008: a link with a missing or invalid input opens with that input marked as in A2 and no result
- [ ] #4 UC-001 A5/BR-009: changing any input after a result clears the result and the inputs in the address until the next calculation
- [ ] #5 NFR-007: no network request carries an input or result other than the page address itself
- [ ] #6 UC-001 BR-001/BR-008: a link value above its maximum (an amount over R$ 9.999.999.999.999,99 or a rate over 99.999,99%) opens marked "Valor inválido." with no result
<!-- AC:END -->
