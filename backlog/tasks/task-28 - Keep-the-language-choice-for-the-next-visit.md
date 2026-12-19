---
id: TASK-28
title: Keep the language choice for the next visit
status: In Progress
assignee:
  - '@claude'
created_date: '2026-12-19T10:13:28Z'
updated_date: '2026-12-19T19:28:37Z'
labels:
  - i18n
milestone: m-2
dependencies:
  - TASK-26
documentation:
  - docs/requirements.md
  - >-
    docs/architecture/decisions/ADR-003-remember-the-theme-choice-in-local-storage.md
priority: medium
type: feature
ordinal: 28000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
An investor who switched the language would otherwise have to switch again on every visit. FR-018 keeps the language choice in the browser and applies it ahead of the browser's preferred languages. C-005 forbids storing inputs or results, not a preference, but ADR-003 requires its own decision for any further use of browser storage: record that ADR (/architecture-decision) before implementing. Depends on TASK-26. Specify the use case before implementing.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 FR-018: after the investor uses the language switch, reloading or opening Fintools again in the same browser shows the chosen language, also when the browser prefers the other language
- [x] #2 FR-018: no language choice is stored until the investor uses the language switch
- [x] #3 Unavailable or blocked browser storage is treated as no language choice, and the switch still works for the open page
- [x] #4 C-005, NFR-007: only the language choice is stored; no input or result is stored and no network request carries the choice
- [ ] #5 An accepted ADR records where the language choice is stored and links C-005
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
ADR-006 (Accepted, 2026-12-19): localStorage key fintools.language, pt or en, written only on a switch; blocked storage or another value counts as no choice.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
ADR-006 recorded. Built storedLanguage/storeLanguage in src/layout/useLanguage.ts. Chrome: switching to PT stored pt; a reload with an en-US browser opened Portuguese.

Tests: BR-004 and A2 in src/layout/useLanguage.test.tsx; breaking the store on switch fails 3 tests.

UC-003 tests, 2026-12-19: AC 1-4 proven by passing tests (kept choice opens the next visit ahead of the browser languages; nothing stored before a switch; blocked storage is no choice; only fintools.language stored and no fetch/XHR on a switch). AC 5 (accepted ADR) is a document check, not covered by tests, so it stays unchecked.
<!-- SECTION:NOTES:END -->
