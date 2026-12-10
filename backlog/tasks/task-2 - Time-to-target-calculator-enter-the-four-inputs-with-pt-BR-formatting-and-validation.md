---
id: TASK-2
title: >-
  Time-to-target calculator: enter the four inputs with pt-BR formatting and
  validation
status: To Do
assignee: []
created_date: '2026-12-09T08:11:51Z'
updated_date: '2026-12-10T07:40:41Z'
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
- [ ] #1 UC-001 BR-001: all four inputs accept digits only and format while typing, last two digits as decimals (123456789 shows 1.234.567,89; 1250 shows 12,50%)
- [ ] #2 UC-001 BR-001: pasting 1234567,89 into the target amount gives R$ 1.234.567,89; pasting 500000 gives R$ 5.000,00
- [ ] #3 UC-001 A2: an empty input, a target amount of R$ 0,00, or a negative value is marked at its field with a message naming the problem, and no result is shown
- [ ] #4 UC-001 A2: after the investor corrects the marked inputs and requests again, the calculation proceeds
- [ ] #5 Usable at 360 CSS px without horizontal scrolling (NFR-005) and operable by keyboard with visible focus (NFR-006)
- [ ] #6 Tests carry the UC-001 id and cover each BR-001 rule
- [ ] #7 UC-001 BR-001: amounts stop at R$ 9.999.999.999.999,99 and the annual interest rate at 99.999,99%; at its maximum a field ignores a further typed digit and ignores a longer pasted value as a whole
<!-- AC:END -->
