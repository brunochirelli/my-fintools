---
id: TASK-26
title: Switch every text between Portuguese (Brazil) and English
status: To Do
assignee: []
created_date: '2026-12-19T10:13:19Z'
labels:
  - i18n
milestone: m-2
dependencies: []
documentation:
  - docs/requirements.md
  - docs/glossary.md
priority: medium
type: feature
ordinal: 26000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Fintools shows its texts only in Portuguese (Brazil), so an investor who reads English better cannot use it comfortably. FR-016 adds English as a second language with a one-click switch, and C-003 now allows Portuguese (Brazil), the default, or English. Only the texts change: amounts stay in reais as R$ 1.234,56 and rates keep the decimal comma in both languages, so input parsing, the FR-008 maximums and the FR-009 copy format are untouched. No use case covers this yet: specify it (/use-case-diagram, /use-case-spec) before implementing, and revisit ADR-002, which still states that texts are pt-BR.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 FR-016: one click on the language switch changes every text of both calculators between Portuguese (Brazil) and English without a reload and without losing the entered inputs or the shown result
- [ ] #2 NFR-009: in English no Portuguese text remains, including field labels, validation messages, the estimate notice, copy confirmations and the page title, and in Portuguese (Brazil) no English text remains
- [ ] #3 C-003: in both languages amounts are shown as R$ 1.234,56, rates use the decimal comma, inputs are parsed in the pt-BR format and the copied required capital stays 1234567,89
- [ ] #4 NFR-006: the language switch is reachable with Tab in reading order and shows a visible focus indicator
- [ ] #5 NFR-005: the language switch fits at a viewport width of 360 CSS pixels without horizontal scrolling
<!-- AC:END -->
