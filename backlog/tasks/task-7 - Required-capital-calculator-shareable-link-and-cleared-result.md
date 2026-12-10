---
id: TASK-7
title: 'Required-capital calculator: shareable link and cleared result'
status: To Do
assignee: []
created_date: '2026-12-09T08:11:51Z'
updated_date: '2026-12-10T07:40:41Z'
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
- [ ] #1 UC-002 BR-006: each calculation request puts both inputs, as entered, valid or not, and nothing else into the query string
- [ ] #2 UC-002 A1: opening that address fills both inputs and shows the same required capital without a further request
- [ ] #3 UC-002 BR-006: a link with a missing or invalid input opens with that input marked as in A2 and no result
- [ ] #4 UC-002 A4/BR-007: changing any input after a result clears the required capital, the copy option, and the inputs in the address
- [ ] #5 NFR-007: no network request carries an input or result other than the page address itself
- [ ] #6 UC-002 BR-001/BR-006: a link value above its maximum (an income over R$ 9.999.999.999.999,99 or a yield over 99.999,99%) opens marked "Valor inválido." with no result
<!-- AC:END -->
