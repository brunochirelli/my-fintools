---
id: TASK-20
title: Move the theme tokens into theme.css
status: Done
assignee:
  - '@claude'
created_date: '2026-12-14T17:31:11Z'
updated_date: '2026-12-14T17:31:38Z'
labels: []
dependencies: []
ordinal: 20000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Components now take colors and fonts from tokens (ADR-004), but the tokens are mixed with page layout in src/styles.css. A theme should be readable and editable in one file.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 The color and font tokens and the light and dark switching rules live in src/theme.css, imported by main.tsx
- [x] #2 src/styles.css declares no tokens
- [x] #3 The app looks the same as before in the light and dark themes
- [x] #4 ADR-004 names src/theme.css as the place of the tokens
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Move the :root blocks to src/theme.css. 2. Import it in main.tsx. 3. Update ADR-004. 4. npm run check, compare built CSS rules and screenshots with the old build.
<!-- SECTION:PLAN:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Moved the tokens and the light and dark switching rules to src/theme.css, imported by main.tsx, and updated ADR-004. Verified: npm run check passes (95 tests); the built CSS holds the same rules as before; screenshots of old and new builds are identical at 1200 and 500 px, light and dark.
<!-- SECTION:FINAL_SUMMARY:END -->
