---
id: TASK-1
title: Choose the stack and set up the web app skeleton
status: In Progress
assignee:
  - '@claude'
created_date: '2026-12-09T08:11:51Z'
updated_date: '2026-12-10T07:07:59Z'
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
- [ ] #2 An ADR records the stack choice and links C-001, C-002 and NFR-007
- [ ] #3 The app runs locally with one documented command and shows an empty pt-BR page
- [ ] #4 A test command runs and passes with at least one placeholder test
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
<!-- SECTION:NOTES:END -->
