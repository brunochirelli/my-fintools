---
id: TASK-24
title: Keep both calculators' inputs in the page address when switching calculators
status: Done
assignee:
  - '@claude'
created_date: '2026-12-15T08:09:09Z'
updated_date: '2026-12-19T13:37:08Z'
labels:
  - UC-001
  - UC-002
milestone: m-1
dependencies: []
documentation:
  - docs/use_cases/UC-001-calculate-time-to-target.md
  - docs/use_cases/UC-002-calculate-required-capital.md
  - docs/requirements.md
priority: high
type: feature
ordinal: 24000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Switching between the calculators loses the last calculation, because the navigation drops the query string and each calculator opens empty. The investor has to retype the inputs of the calculator they return to. FR-014 and FR-015 make the page address the source of truth: it keeps the inputs of the last calculation request of both calculators, and returning to a calculator restores them. The change reaches both use cases because the navigation, the shareable link and the cleared-result rule are shared.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 FR-014, UC-001 BR-014, UC-002 BR-008: switching from one calculator to the other keeps in the page address the inputs of the last calculation request of both calculators
- [x] #2 FR-015, UC-001 A8, UC-002 A6: returning to a calculator fills its inputs from the page address and calculates again without a further request
- [x] #3 UC-001 BR-014, UC-002 BR-008: a last calculation request with an invalid input is restored with that input marked as in A2 and no result
- [x] #4 UC-001 BR-014, UC-002 BR-008: an input changed without a new calculation request is not kept, so returning shows the last calculation request
- [x] #5 UC-001 BR-009, UC-002 BR-007: changing an input after a result clears the result and the option to copy it, and leaves the inputs of the last calculation request in the page address
- [x] #6 UC-001 BR-008 and BR-013: the shareable link shown and copied holds the inputs of both calculators, and opening it restores both
- [x] #7 UC-001 BR-008, UC-002 BR-006: a calculator whose own inputs the page address does not hold opens empty with nothing marked and no result, also when the address holds only the other calculator's inputs
- [x] #8 C-005, NFR-007: no input or result is stored outside the page address and no network request carries one
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Scope: UI layer only (Layers: UI); the Service layer (src/calc) has nothing to do; no layer skill is installed, so this run builds the UI itself.
2. src/layout/AppLayout.tsx: build the two navigation links with the current query string (pathname plus location.search) and pass them to NavMenu as props, since src/ui must not read the router; keep Outlet key so a calculator opened again re-reads its last calculation request; rewrite the UC-002 BR-006 comment.
3. src/routes/TimeToTargetRoute.tsx and RequiredCapitalRoute.tsx: stop clearing the address when an input changes after a result (UC-001 BR-009, UC-002 BR-007); marker comments for UC-001 BR-014 and A8, UC-002 BR-008 and A6.
4. TimeToTargetRoute shareableLink: start from the current query string and overwrite its own four keys from the entered fields, so the shown and copied address also holds the keys of the required-capital calculator (UC-001 BR-008, BR-013); do not rely on the address nuqs writes after the request.
5. Verify that nuqs keeps the other calculator keys when one route writes its own; drive the production build in the browser: calculate in both and switch back and forth, edit then switch (edit dropped), invalid request then switch (marked, no result), copy the link (six keys, reopens both).
6. No tests in this run: the test that expects the address to be cleared after an edit (TimeToTargetRoute.test.tsx, UC-001 A5/BR-009) now contradicts the spec and goes to /use-case-test UC-001.

2026-12-16, design A chosen by the user (no new dependency): automated tests in src/calc/requiredCapital.test.ts (BR-002, BR-003, NFR-001; expected values from exact fractions, not from the module) and src/routes/RequiredCapitalRoute.test.tsx (main scenario, A1-A6, BR-001 to BR-008). The code exists, so each rule is broken on purpose once to see its test fail. The code changes only if a test finds a defect. Layout, focus visibility and network requests are checked in the browser at 1280 and 360 px.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Built (UI layer only; no layer skill is installed): AppLayout builds the two navigation links with the current query string through nuqs useOptimisticSearchParams (the router location does not follow nuqs writes, which use history.replaceState); both routes no longer clear the address when an input changes after a result; TimeToTargetRoute shareableLink starts from the current query string and overwrites its own four keys, so the shown and copied link holds all six keys. src/calc was not touched.
Checked: npm run build, npm run lint and npm run format:check pass. Production build driven in Chrome with a scratchpad flow: calculated both calculators and switched back and forth (both restored with results, six keys in the address, links carry the query); edit without request then round trip (edit dropped, result back); empty target requested (address takes meta=, field marked Campo obrigatorio., no result, restored the same after a round trip); six-key link opened cold (both calculators restored); copy confirmed with Link copiado. and the copied address holds six keys; localStorage, sessionStorage and cookies empty; network requests are only the page and its assets.
npm test: 92 pass, 3 fail. The three failures are the cases of the existing test UC-001 A5/BR-009 in TimeToTargetRoute.test.tsx, which still expects the address to be empty after an edit. That contradicts UC-001 BR-009 and UC-002 BR-007 as now specified; the test is not edited here. /use-case-test UC-001 reconciles it. Until then npm run check fails and the pre-push hook blocks a push.

Follow-up: shareableLink in TimeToTargetRoute now uses nuqs createSerializer(LINK_KEYS, { urlKeys: LINK_URL_KEYS }) with the search params from useOptimisticSearchParams as base, replacing the hand-built URLSearchParams over window.location.search; LINK_URL_KEYS is no longer read by hand. Checked: build, lint and format:check pass; npm test unchanged (92 pass, same 3 UC-001 A5/BR-009 failures awaiting /use-case-test UC-001); production build in Chrome: opened with only the required-capital keys, requested a calculation, the shown link held all six keys.

Tests: the three UC-001 A5/BR-009 cases in TimeToTargetRoute.test.tsx now expect the new rule (BR-009, BR-014): the result is cleared and the page address keeps the inputs of the last request, also after the throttle of nuqs. npm run check passes (95 tests). Still open for /use-case-test: new tests for UC-001 A8 and BR-014, and the UC-002 equivalents in the required-capital tests.

2026-12-16: the UC-002 tests for A6 and BR-008 are written (src/routes/RequiredCapitalRoute.test.tsx). Still open: the UC-001 tests for A8 and BR-014.

2026-12-19: closed after re-running npm run check (build, lint, format and 136 tests pass). Open for /use-case-test UC-001: tests for A8 and BR-014 (restore on return); the UC-002 equivalents exist.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Switching between the calculators keeps the last calculation. The navigation now carries the page address, so it holds the inputs of both calculators, and returning to a calculator fills its inputs from the address and calculates again (FR-014, FR-015, UC-001 A8 and BR-014, UC-002 A6 and BR-008). Changing an input after a result clears the result but leaves the last request in the address, and the shown and copied shareable link holds the inputs of both calculators. Verified in the browser against all eight acceptance criteria. Follow-up: the existing test of UC-001 A5/BR-009 expects the old clear-on-edit behaviour and fails (3 cases); /use-case-test UC-001 must reconcile it and add tests for A8, A6, BR-014 and BR-008 before the pre-push check passes.
<!-- SECTION:FINAL_SUMMARY:END -->
