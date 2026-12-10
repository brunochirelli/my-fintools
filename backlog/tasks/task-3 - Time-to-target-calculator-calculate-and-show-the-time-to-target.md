---
id: TASK-3
title: 'Time-to-target calculator: calculate and show the time to target'
status: Done
assignee:
  - '@claude'
created_date: '2026-12-09T08:11:51Z'
updated_date: '2026-12-10T08:17:37Z'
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
- [x] #1 UC-001 BR-002: the annual rate is converted with (1 + annual)^(1/12) - 1
- [x] #2 UC-001 BR-003: time to target is the smallest whole month n at whose end the invested amount is >= target, with no intermediate rounding
- [x] #3 UC-001 BR-006: shown as e.g. '12 anos e 3 meses (147 meses)', '1 ano e 1 mês (13 meses)', '2 anos (24 meses)', and under 12 months as months only ('5 meses')
- [x] #4 UC-001 A3/BR-004: when initial amount >= target, shows '0 meses' and says the target is already held
- [x] #5 UC-001 A4/BR-005: when the target is not reached by month 1,200, says it is not reached within 100 years and shows no time; exactly 1,200 months is shown
- [x] #6 UC-001 BR-007: every result, including A3 and A4, shows the estimate notice
- [x] #7 NFR-002: tests match the BR-003 reference formula to the month (0 months difference)
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. src/calc/timeToTarget.ts: BR-002 monthly rate; BR-003 recurrence in centavos (exact at 0%), no rounding; BR-004 already reached; BR-005 horizon 1,200 months (exactly 1,200 shown)
2. Unit tests against reference values from an independent exact computation of the BR-003 recurrence (Python Decimal, 50 digits)
3. src/ui/timeToTargetText.ts: BR-006 pt-BR wording (unit-tested formatter seam)
4. Route: result after a valid request, A3/A4 statements, BR-007 estimate notice with every result; no result in A2
5. Markers // UC-001 BR-00X:
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Built: src/calc/timeToTarget.ts (BR-002 monthly rate; BR-003 recurrence in centavos, no rounding; BR-004 already reached; BR-005 horizon 1,200 months, month 1,200 shown), src/ui/timeToTargetText.ts (BR-006), src/ui/TimeToTargetResult.tsx (result + BR-007 notice), route shows the result after a valid request and none in A2.
Reference: scripts/time_to_target_reference.py computes BR-003 exactly (Python Decimal, 50 digits) and writes 300 seeded random cases to src/calc/fixtures/time-to-target-reference.json; all match.
Code review found that floating-point compounding reported a target reached exactly (e.g. R$ 100,00 at 1% to R$ 101,00) one month late (13 instead of 12). Fixed with a relative equality tolerance of 1e-11 (≈40× the worst drift over 1,200 months; 0,01 centavo on the largest target); 6 exact-boundary tests added.
Defaults the spec does not state (for /open-questions): A3 statement "Você já tem o valor da meta.", A4 statement "A meta não é alcançada em 100 anos.", totals of 1.000+ months with the pt-BR thousands separator ("1.200 meses").
Verified: npm test 73 passed; tsc -b clean; mutation (simple annual/12 rate) turns 7 tests red; production build in Chrome at 360 px shows "1 ano (12 meses)" for the boundary case and the A3 statement with the notice.
AC #7 left unchecked: it names a reference spreadsheet, but the glossary (Reference Formula) says no external spreadsheet is the reference and OQ-003 dropped the case count. The tests check the BR-003 reference formula instead; the AC wording needs the user's decision.

Correction (2026-12-10): the tolerance figures above were wrong. The worst drift is ≈ 5 × 10⁻¹³ (2 × 1,200 × 2⁻⁵²), so 1e-11 is ≈ 20× it, not 40×. On the largest target (R$ 9.999.999.999.999,99) the tolerance is ≈ R$ 100,00, not 0,01 centavo; on R$ 1.000.000,00 it is 0,001 centavo. This is a numerical-accuracy decision for NFR-002 to record in an ADR.

AC #7 reworded on the user's decision (2026-12-10): the reference is the BR-003 formula, not a spreadsheet. Evidence: src/calc/timeToTarget.test.ts, 20 passed. That covers the 300 cases from the exact Python computation of BR-003 (scripts/time_to_target_reference.py), 6 exact-boundary cases (target = initial × (1 + annual rate)^k), and the hand-picked BR-003, BR-004 and BR-005 cases.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Calculation and display of the time to target (UC-001 BR-002 to BR-007, A3, A4). src/calc/timeToTarget.ts implements the BR-002 monthly rate and the BR-003 recurrence in centavos, with no rounding. Already reached targets (BR-004) and the 1,200-month horizon (BR-005) are covered. A relative equality tolerance of 1e-11 keeps an exactly reached target from being reported a month late. src/ui renders the BR-006 pt-BR wording and the BR-007 estimate notice with every result, and A2 shows no result.
Verified: the reference formula matches to the month on 300 exact Python cases and 6 boundary cases (NFR-002); route integration tests; typecheck; a Chrome check of the production build at 360 px.
Follow-ups:
- Record the tolerance in an ADR (/architecture-decision ADR-001), since it is a numerical-accuracy decision.
- Record the A3/A4 wording and the "1.200 meses" format with /open-questions.
<!-- SECTION:FINAL_SUMMARY:END -->
