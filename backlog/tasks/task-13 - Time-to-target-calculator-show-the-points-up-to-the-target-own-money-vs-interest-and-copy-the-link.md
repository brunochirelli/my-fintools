---
id: TASK-13
title: >-
  Time-to-target calculator: show the points up to the target, own money vs
  interest, and copy the link
status: Done
assignee:
  - '@claude'
created_date: '2026-12-12T12:34:43Z'
updated_date: '2026-12-12T12:39:23Z'
labels:
  - UC-001
milestone: m-0
dependencies: []
references:
  - https://claude.ai/artifact/KWC7q5cXWKnjFX1fyYzGRi
documentation:
  - docs/use_cases/UC-001-calculate-time-to-target.md
priority: medium
type: feature
ordinal: 13000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The result only says how long the target takes. Investors want to follow their progress toward it, see how much of it the interest pays for, and send the calculation to someone. The layout follows the design mock: split bar, then No caminho, then estimate notice, then the copy link button. The mock's target headline is not part of this task.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 A time to target shows own money and interest earned to the centavo, with a split bar (FR-012, BR-011)
- [x] #2 A time to target shows the invested amount at five points up to it, in whole reais with bars, the last highlighted (FR-011, BR-012)
- [x] #3 Under five months, repeated and zero months are left out; already reached and beyond horizon show no split or points
- [x] #4 Every result offers Copiar link deste cálculo, shows the query string, and confirms or reports failure (FR-013, BR-013)
- [x] #5 No horizontal scrolling at 360 CSS px, including the largest amounts (NFR-005)
- [x] #6 Tests cover BR-011 to BR-013; npm test and npm run build pass
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. src/calc/projection.ts: own money, interest and the five points, from the BR-003 recurrence (BR-011, BR-012), with tests against an independent Decimal computation
2. src/utils: pt-BR text for the amounts and point durations
3. src/ui: MoneySplit, ProjectionPoints and ShareLink components; CopyButton takes its messages
4. Route: compute with the result so A1 and A5 work as before; route tests
5. Styles; npm test, npm run build, browser check at desktop and 360 px
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Added FR-011 to FR-013, three glossary terms, and UC-001 steps 6-7, A6-A7, BR-011 to BR-013. Point spacing and the under-5-months rule are assumptions (OQ-029, OQ-030). UC-001 is still Draft; the user asked to implement.
CopyButton now announces with aria-live instead of role=status, so the result stays the only status region. Kept RESULTADO.TXT and the mono font for the heading (pixel G reads as Q). The mock headline with the target amount was left out by choice.
Verified: npm test (94), npm run build, browser at 360 px dark (also largest amounts, no horizontal scroll) and 1280 px light. No Playwright suite exists in the repo yet; Safari and Firefox not checked.

After closing: moved the point-row logic to src/utils/projectionRows.ts (ADR-002) and build the shareable link in the route. Copy-link defaults recorded as OQ-031. npm test and build pass.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
A time to target now shows own money vs interest earned, the invested amount at five points up to it, and a button that copies the shareable link. Calculation is a separate pure module (src/calc/projection.ts), so the time-to-target result is unchanged. 94 tests and the build pass; layout checked in Chrome at 360 and 1280 px.
<!-- SECTION:FINAL_SUMMARY:END -->
