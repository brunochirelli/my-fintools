---
id: TASK-12
title: Add a light and dark theme button
status: Done
assignee:
  - '@claude'
created_date: '2026-12-12T11:58:42Z'
updated_date: '2026-12-12T12:03:36Z'
labels: []
dependencies: []
documentation:
  - docs/architecture/stack.md
  - >-
    docs/architecture/decisions/ADR-003-remember-the-theme-choice-in-local-storage.md
priority: medium
type: feature
ordinal: 12000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The retro look follows the system colour setting, so the other theme can only be seen by changing the operating system. A button in the app switches between them, and the app remembers the choice. The theme is the only thing kept in browser storage: investor inputs and results still are not (C-005).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 A button in the header switches between the light and dark themes, and its label names the theme it switches to
- [x] #2 Until the button is used, the app follows the system colour setting
- [x] #3 The choice survives a reload and opening a shareable link
- [x] #4 The theme is the only value written to browser storage, and the app still works when storage is blocked (C-005)
- [x] #5 The button is reachable with Tab in reading order and the header has no horizontal scrolling at 360 CSS px
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Add useTheme in src/layout (system setting plus an in-memory override set on the root element) and ThemeToggle in src/ui
2. Declare each colour once with light-dark() and switch with color-scheme
3. Test the toggle and update the UC-001 Tab-order test
4. npm test, npm run build, check in the browser

5. The user asked for the choice to be remembered: ADR-003, localStorage in useTheme, a head script in index.html against a flash of the other theme, and updated docs
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Each colour is now declared once with light-dark(); the button sets color-scheme through data-theme on the root element. The built stylesheet (where the build rewrites light-dark) was injected into the dev page and gave the right background for system light and dark, with and without a forced theme.
The UC-001 Tab-order test now starts with the theme button.

Remembering the choice added ADR-003 and updated stack.md and entity_model.md. A head script in index.html applies the stored theme before the first paint.
Verified: npm test (81 pass), npm run build; in the built-in browser a dark choice survived opening a shareable link under a light system setting. Header width at 360 px was checked before storage was added; the header markup has not changed since.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Added a header button that switches between light and dark. Until used, the app follows the system setting; the choice is remembered in localStorage (ADR-003), the only value the app stores. Inputs and results are still never stored.

Verified: npm test (81 pass), npm run build, built-in browser. Not checked in Safari or Firefox.
<!-- SECTION:FINAL_SUMMARY:END -->
