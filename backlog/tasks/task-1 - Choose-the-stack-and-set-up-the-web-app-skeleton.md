---
id: TASK-1
title: Choose the stack and set up the web app skeleton
status: Done
assignee:
  - '@claude'
created_date: '2026-12-09T08:11:51Z'
updated_date: '2026-12-10T07:11:52Z'
labels:
  - setup
milestone: m-0
dependencies: []
references:
  - docs/requirements.md
  - docs/vision.md
priority: high
type: chore
ordinal: 1000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Nothing can be built until the project has a technology stack and an empty app that runs. Fintools is a responsive web app with no accounts and no server-side data (C-001, C-004, C-005), and every calculation runs in the browser (NFR-007). The AIUP construction skills (/use-case-implement, /use-case-test) read the stack from docs/architecture/stack.md, which does not exist yet.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 docs/architecture/stack.md records the chosen layers, technologies and commands (created with /stack)
- [x] #2 An ADR records the stack choice and links C-001, C-002 and NFR-007
- [x] #3 The app runs locally with one documented command and shows an empty pt-BR page
- [x] #4 A test command runs and passes with at least one placeholder test
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Record the stack with /stack in docs/architecture/stack.md (AC #1)
2. Record the stack choice as an ADR linked to C-001, C-002, NFR-007 (/architecture-decision) (AC #2)
3. Scaffold the React + Vite + TypeScript app with an empty pt-BR page and one documented run command (AC #3)
4. Set up Vitest with a placeholder test that passes (AC #4)
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Stack recorded in docs/architecture/stack.md via /stack (2026-12-10): React + Vite + TS SPA (UI), pure TS calculation module in src/calc/ (Service, runs in browser), Playwright E2E with scope "Use cases and test cases"; Migration/Persistence/Client/API are – (C-004, C-005, NFR-007). UI is its own integration layer (component tests run with the real calc module). No layer skill installed for any layer; aiup-playwright still to install for the E2E test skill.

Stack refined (2026-12-10, user decision): React 19 (latest 19.x), React Router 8 for routes, nuqs 2 for search-param state (FR-010) via its react-router/v8 adapter, Zod 4 for input validation. Module dependency direction layout → routes → ui → calc; src/layout/ and src/routes/ added to the module layout. Zod schemas placed in src/calc/ (BR-001 is a business rule).

ADR-001 (Accepted) written in docs/architecture/decisions/, linking C-001, C-002, C-004, C-005, NFR-007, NFR-001, NFR-002, FR-010.
Skeleton: Vite 8 + React 19.3 + TypeScript 7, React Router 8 (createBrowserRouter, RouterProvider from react-router/dom), nuqs 2 NuqsAdapter (react-router/v8) in src/layout/AppLayout.tsx, Zod 4 installed (unused until the first use case). Vitest 5 + jsdom + Testing Library; npm test runs `vitest run`.
Verified: npm test → 1 passed (AppLayout renders the shell at /); npm run build → tsc -b and vite build succeed; npm run dev serves index.html with lang="pt-BR" and src/main.tsx (HTTP 200).
Playwright is not installed yet: it gets added with the first E2E test (after aiup-playwright is installed and /stack is rerun).

Moved the route table to src/router.tsx (above layout → routes → ui → calc) so routes/ no longer imports layout/; placeholder test moved to src/router.test.tsx. npm test (1 passed) and npm run build re-verified.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Recorded the stack (docs/architecture/stack.md via /stack) and its rationale (ADR-001): a static React 19 SPA with no backend, React Router 8, nuqs 2 for search-param state, Zod 4 for validation, and a pure TS calculation module in src/calc/; dependency direction layout → routes → ui → calc.
Scaffolded the app: `npm run dev` serves an empty pt-BR page with the Fintools shell; `npm test` runs one passing Vitest + Testing Library test; `npm run build` passes. README documents the commands.
Follow-ups: install aiup-playwright and rerun /stack before the first E2E test; no AIUP layer skill covers Service/UI tests, so /use-case-test skips those layers until test skills exist; the layout → routes → ui → calc direction is not enforced by a lint rule yet.
<!-- SECTION:FINAL_SUMMARY:END -->
