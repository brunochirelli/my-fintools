---
id: TASK-19
title: Window component with its own themeable stylesheet
status: Done
assignee:
  - '@claude'
created_date: '2026-12-14T17:25:29Z'
updated_date: '2026-12-14T17:26:02Z'
labels: []
dependencies: []
ordinal: 19000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Third component of the design system (ADR-004), after Button and DigitInput. The window looks right today; only where its styles live changes.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Window styles live in src/ui/Window.css, imported by Window.tsx, and use only theme tokens for colors and fonts
- [x] #2 src/styles.css only places windows within the calculator layout
- [x] #3 Windows look the same as before, side by side and stacked, in the light and dark themes
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Move the window look to src/ui/Window.css. 2. Keep the flex sizing in styles.css as .calculator > .window. 3. npm run check and compare screenshots of old and new builds at wide and narrow widths.
<!-- SECTION:PLAN:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Moved the window look to src/ui/Window.css, imported by Window.tsx; styles.css keeps only the flex sizing as .calculator > .window. Verified: npm run check passes (95 tests); screenshots of old and new production builds are identical at 1200 and 500 px widths, both calculators, light and dark.
<!-- SECTION:FINAL_SUMMARY:END -->
