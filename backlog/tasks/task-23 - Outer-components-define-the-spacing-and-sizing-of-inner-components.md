---
id: TASK-23
title: Outer components define the spacing and sizing of inner components
status: Done
assignee:
  - '@claude'
created_date: '2026-12-14T18:21:02Z'
updated_date: '2026-12-14T18:22:05Z'
labels: []
dependencies: []
ordinal: 23000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
src/styles.css still holds how components are composed, and some components set their own outer margin. The rule, always from outer to inner: the outer component defines the spacing and sizing of the components inside it. TASK-5 to TASK-7 also touch the routes.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 src/styles.css holds only page-wide base styles, with no component or element composition
- [x] #2 No component sets an outer margin of its own; the component that contains it sets the spacing
- [x] #3 The rule is recorded in CODING_STANDARDS.md and ADR-004
- [x] #4 The app looks the same as before at 1200, 500 and 360 px, in the light and dark themes
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Add Page, Calculator and Form components that own the composition now in styles.css. 2. Move the outer margins of ShareLink, ResultValue, EstimateNotice and ProjectionPoints to Result, and the narrow NavMenu width to Header. 3. Record the rule. 4. npm run check and compare screenshots with the old build.
<!-- SECTION:PLAN:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Added Page, Calculator and Form, which own the composition that was in styles.css. Result now spaces its content and actions, Header sizes the menu on narrow screens, and Button no longer takes a className. Rule recorded in CODING_STANDARDS.md and ADR-004. Verified: npm run check passes (95 tests); 42 screenshot pairs against the previous commit are identical (1200, 500, 360 px, light and dark).
<!-- SECTION:FINAL_SUMMARY:END -->
