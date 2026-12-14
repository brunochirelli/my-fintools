---
id: TASK-21
title: Header and NavMenu components with their own themeable stylesheets
status: Done
assignee:
  - '@claude'
created_date: '2026-12-14T17:51:27Z'
updated_date: '2026-12-14T17:52:10Z'
labels: []
dependencies: []
ordinal: 21000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The header and the calculator navigation are still styled by element selectors in src/styles.css. They move into the design system (ADR-004).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Header and NavMenu are components in src/ui/, each importing its own stylesheet that uses only theme tokens for colors and fonts
- [x] #2 src/styles.css holds no header title or navigation rules
- [x] #3 Header and navigation look the same as before at wide and narrow widths, down to 360 px, in the light and dark themes
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Add Header and NavMenu with their CSS. 2. Use them in AppLayout. 3. Remove the old rules from styles.css. 4. npm run check and compare screenshots, using a 360 px frame for the narrow layout.
<!-- SECTION:PLAN:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Added Header and NavMenu (src/ui/, each with its own stylesheet); AppLayout uses them and styles.css lost the header title, navigation and twitch rules. Verified: npm run check passes (95 tests); screenshots of old and new builds are identical at 1200, 500 and 360 px, light and dark (one 360 px pair differed once and matched on three retakes). The title animation was checked in the built CSS only, since screenshots ran with reduced motion.
<!-- SECTION:FINAL_SUMMARY:END -->
