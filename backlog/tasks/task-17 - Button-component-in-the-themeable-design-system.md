---
id: TASK-17
title: Button component in the themeable design system
status: Done
assignee:
  - '@claude'
created_date: '2026-12-14T17:10:39Z'
updated_date: '2026-12-14T17:11:47Z'
labels: []
dependencies: []
ordinal: 17000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The frontend is now organized as a themeable design system first: components take their look from theme tokens and own their CSS. Button is the first one. Today button styles are global element rules in src/styles.css. Window is considered good and stays as it is. TASK-5 to TASK-7 also touch the required-capital route.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Every button in the app is rendered by the Button component in src/ui/
- [x] #2 Button styles live in src/ui/Button.css, imported by Button.tsx, and use only theme tokens for colors and fonts
- [x] #3 Buttons look the same as before in the light and dark themes
- [x] #4 The design system direction is recorded in an ADR and docs/architecture/stack.md matches it
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Add Button.tsx and Button.css with secondary, primary and icon variants. 2. Use it in both routes, CopyButton and ThemeToggle. 3. Remove button rules from styles.css, keeping nav a. 4. Record ADR-004 and update stack.md. 5. npm run check and compare screenshots.
<!-- SECTION:PLAN:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Added the Button component (src/ui/Button.tsx and Button.css) with secondary, primary and icon variants; all four buttons use it and the global button rules left src/styles.css. Recorded ADR-004 and updated stack.md. Verified: npm run check passes (95 tests); screenshots of old and new production builds are identical for both calculators with results, light and dark. Press and hover states were not exercised. Also removed one extra blank line in README.md that failed the format check.
<!-- SECTION:FINAL_SUMMARY:END -->
