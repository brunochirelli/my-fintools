---
id: TASK-3
title: 'Time-to-target calculator: calculate and show the time to target'
status: To Do
assignee: []
created_date: '2026-12-09T08:11:51Z'
labels:
  - UC-001
  - R1
milestone: m-0
dependencies:
  - TASK-2
documentation:
  - docs/use_cases/UC-001-calculate-time-to-target.md
priority: high
type: feature
ordinal: 3000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Story map step: 'See how long it takes'. This is the payoff of R1: the investor gets a date they can plan around. Results must match the reference spreadsheet to the month (NFR-002) or investors won't trust them.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 UC-001 BR-002: the annual rate is converted with (1 + annual)^(1/12) - 1
- [ ] #2 UC-001 BR-003: time to target is the smallest whole month n at whose end the invested amount is >= target, with no intermediate rounding
- [ ] #3 UC-001 BR-006: shown as e.g. '12 anos e 3 meses (147 meses)', '1 ano e 1 mês (13 meses)', '2 anos (24 meses)', and under 12 months as months only ('5 meses')
- [ ] #4 UC-001 A3/BR-004: when initial amount >= target, shows '0 meses' and says the target is already held
- [ ] #5 UC-001 A4/BR-005: when the target is not reached by month 1,200, says it is not reached within 100 years and shows no time; exactly 1,200 months is shown
- [ ] #6 UC-001 BR-007: every result, including A3 and A4, shows the estimate notice
- [ ] #7 NFR-002: tests reproduce every reference spreadsheet case to the month
<!-- AC:END -->
