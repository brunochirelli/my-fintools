---
id: TASK-18
title: DigitInput component with its own themeable stylesheet
status: Done
assignee:
  - '@claude'
created_date: '2026-12-14T17:19:34Z'
updated_date: '2026-12-14T17:20:00Z'
labels: []
dependencies: []
ordinal: 18000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Second component of the design system (ADR-004), after Button. The field styles are still global rules in src/styles.css.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 DigitInput styles live in src/ui/DigitInput.css, imported by DigitInput.tsx, use only theme tokens for colors and fonts, and its classes carry the component name
- [x] #2 src/styles.css holds no field rules
- [x] #3 Fields look the same as before, empty, filled and marked as invalid, in the light and dark themes
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Move the field rules to src/ui/DigitInput.css with digit-input class names. 2. Import it in DigitInput.tsx. 3. npm run check and compare screenshots of old and new builds.
<!-- SECTION:PLAN:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Moved the field styles from src/styles.css to src/ui/DigitInput.css with digit-input class names, imported by DigitInput.tsx. Verified: npm run check passes (95 tests); screenshots of old and new production builds are identical for empty, filled and invalid fields, light and dark. The focus ring comes from the unchanged global rule and was not screenshotted.
<!-- SECTION:FINAL_SUMMARY:END -->
