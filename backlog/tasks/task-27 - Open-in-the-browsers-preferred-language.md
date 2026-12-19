---
id: TASK-27
title: Open in the browser's preferred language
status: To Do
assignee: []
created_date: '2026-12-19T10:13:27Z'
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
- [ ] #1 FR-017: with no language choice, Fintools opens in English when English comes before Portuguese among the browser's preferred languages
- [ ] #2 FR-017: with no language choice, Fintools opens in Portuguese (Brazil) when Portuguese comes first or when neither language is among the browser's preferred languages
- [ ] #3 Opening a shareable link follows the same rule: the link carries no language
<!-- AC:END -->
