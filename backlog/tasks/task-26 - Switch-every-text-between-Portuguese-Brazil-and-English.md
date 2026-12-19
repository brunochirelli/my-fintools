---
id: TASK-26
title: Switch every text between Portuguese (Brazil) and English
status: In Progress
assignee:
  - '@claude'
created_date: '2026-12-19T10:13:19Z'
updated_date: '2026-12-19T19:28:37Z'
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
- [x] #1 FR-016: one click on the language switch changes every text of both calculators between Portuguese (Brazil) and English without a reload and without losing the entered inputs or the shown result
- [x] #2 NFR-009: in English no Portuguese text remains, including field labels, validation messages, the estimate notice, copy confirmations and the page title, and in Portuguese (Brazil) no English text remains
- [x] #3 C-003: in both languages amounts are shown as R$ 1.234,56, rates use the decimal comma, inputs are parsed in the pt-BR format and the copied required capital stays 1234567,89
- [ ] #4 NFR-006: the language switch is reachable with Tab in reading order and shows a visible focus indicator
- [ ] #5 NFR-005: the language switch fits at a viewport width of 360 CSS pixels without horizontal scrolling
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Approved design (user, 2026-12-19): src/i18n.ts beside main.tsx sets up i18next with bundled src/locales/pt.json and en.json (ADR-005), pt default and fallback.
2. Components read texts with useTranslation(); src/utils wording functions take t (default: the shared i18next instance) so src/utils imports no React.
3. src/ui/LanguageToggle.tsx (EN/PT, label English/Português, UC-003 BR-006) next to the theme button.
4. src/test-setup.ts pins navigator.languages to pt-BR (approved) so the existing tests keep covering the default.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Built: i18next 27.2.15 + react-i18next 18.0.3; src/i18n.ts; src/locales/pt.json and en.json with the same keys (English from UC-003 BR-007/BR-008); every text of both calculators, the header, the window titles and the waiting screen moved to keys; time to target via i18next plurals with _zero (pt counts 0 as singular), counts keep pt-BR grouping; html lang follows the language. Checked: tsc, eslint, build pass; 138/140 tests pass. The 2 failures are the NFR-006 tab-order tests of UC-001 and UC-002: their order list predates the language button, which now follows the theme button; not edited here (use-case-implement never edits tests) -> /use-case-test. Production build in Chrome: browser en-US opens English, amounts R$ 71.000,00, switch to PT keeps inputs, result and address, 360 px has no horizontal scroll.

Tests (/use-case-test UC-003): src/layout/useLanguage.test.tsx (switch, BR-001/003/005/006/007, NFR-006, NFR-009, C-005), src/utils/timeToTargetText.en.test.ts (BR-008), src/locales/locales.test.ts (pt/en key parity). The NFR-006 tab-order tests of UC-001 and UC-002 now include the language switch. npm run check passes: 180 tests.

UC-003 tests (UI layer, src/layout/useLanguage.test.tsx), 2026-12-19: AC 1-3 proven by passing tests (switch keeps inputs/result/address; no Portuguese left in English incl. the page title and html lang; pt-BR amounts and rates in both languages). AC 4 (visible focus indicator) and AC 5 (360 px) stay open: jsdom cannot observe them and the E2E layer (Playwright) was not added. Tab order and Enter are tested.
<!-- SECTION:NOTES:END -->
