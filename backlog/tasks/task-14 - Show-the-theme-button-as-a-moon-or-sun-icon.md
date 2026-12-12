---
id: TASK-14
title: Show the theme button as a moon or sun icon
status: Done
assignee:
  - '@claude'
created_date: '2026-12-12T16:49:13Z'
updated_date: '2026-12-12T16:50:03Z'
labels: []
dependencies: []
type: feature
ordinal: 14000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The header theme button reads 'Tema escuro' or 'Tema claro'. Show an icon instead: a moon to switch to the dark theme and a sun to switch to the light theme, drawn in the pixel style of the logo. The button keeps those words as its accessible name.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 The theme button shows a moon in the light theme and a sun in the dark theme, with no visible text
- [x] #2 The button keeps a name that says which theme it switches to, for screen readers and on hover
- [x] #3 The button stays at least 44 by 44 CSS px, reachable with Tab, and the header has no horizontal scrolling at 360 CSS px
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Inline pixel-art SVG in ThemeToggle, aria-label and title carry the name, square button style, test, browser check
<!-- SECTION:PLAN:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
The theme button now shows a pixel-art moon (light theme) or sun (dark theme) instead of text. "Tema escuro"/"Tema claro" remain as its accessible name and hover title.

Verified: npm test, npm run build, built-in browser at 360 px in both themes (button 44x44, no horizontal scroll). Not checked in Safari or Firefox.
<!-- SECTION:FINAL_SUMMARY:END -->
