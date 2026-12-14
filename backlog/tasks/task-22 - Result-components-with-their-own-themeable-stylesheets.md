---
id: TASK-22
title: Result components with their own themeable stylesheets
status: Done
assignee:
  - '@claude'
created_date: '2026-12-14T17:55:06Z'
updated_date: '2026-12-14T17:56:16Z'
labels: []
dependencies: []
ordinal: 22000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The styles of the result area are the last component styles left in src/styles.css (ADR-004). The two results also share a wrapper, a headline value and an estimate notice that callers build from class names.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Every component of the result area imports its own stylesheet, using only theme tokens for colors and fonts, with class names carrying the component name
- [x] #2 The wrapper, headline value and estimate notice shared by both results are components
- [x] #3 src/styles.css holds only page-wide styles and layout
- [x] #4 Results and the waiting message look the same as before at 1200, 500 and 360 px, in the light and dark themes
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Add Result, ResultValue and EstimateNotice. 2. Move the styles of MoneySplit, ProjectionPoints, ShareLink, CopyButton and WaitingForCalculation next to them, prefixing class names. 3. npm run check, compare built CSS rules and screenshots with the old build.
<!-- SECTION:PLAN:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Added Result, ResultValue and EstimateNotice; MoneySplit, ProjectionPoints, ShareLink, CopyButton and WaitingForCalculation each import their own stylesheet with prefixed class names. styles.css holds only page styles and layout. Verified: npm run check passes (95 tests); built CSS differs only by regrouping after mapping the new names back; 36 screenshot pairs (month result, stacked points, already reached, beyond horizon, required capital, waiting; 1200, 500, 360 px; light and dark) are identical. Animations and the copied/failed messages were not watched in a browser.
<!-- SECTION:FINAL_SUMMARY:END -->
