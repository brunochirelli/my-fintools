---
id: TASK-27
title: Open in the browser's preferred language
status: In Progress
assignee:
  - '@claude'
created_date: '2026-12-19T10:13:27Z'
updated_date: '2026-12-19T19:28:37Z'
labels:
  - i18n
milestone: m-2
dependencies:
  - TASK-26
documentation:
  - docs/requirements.md
priority: medium
type: feature
ordinal: 27000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
An investor whose browser prefers English should not have to find the language switch on the first visit. FR-017 picks the starting language from the browser's preferred languages whenever the investor has no language choice. Depends on TASK-26, which brings the English texts. Specify the use case before implementing.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 FR-017: with no language choice, Fintools opens in English when English comes before Portuguese among the browser's preferred languages
- [x] #2 FR-017: with no language choice, Fintools opens in Portuguese (Brazil) when Portuguese comes first or when neither language is among the browser's preferred languages
- [x] #3 Opening a shareable link follows the same rule: the link carries no language
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Starting language in src/layout/useLanguage.ts startingLanguage(): kept choice, else first part of navigator.languages (pt or en), else pt; used by src/i18n.ts at init (UC-003 BR-002).
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Built in src/layout/useLanguage.ts. Chrome with en-US and nothing stored opened English.

Tests: startingLanguage cases for BR-002 in src/layout/useLanguage.test.tsx.

UC-003 tests, 2026-12-19: the wiring in src/i18n.ts is now exercised by reloading the module with different navigator.languages and kept choices (BR-002, Post-S-2); BR-005 test shows the shareable link carries no language.
<!-- SECTION:NOTES:END -->
