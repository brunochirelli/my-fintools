# Stack

**For the agent:** read before writing code. This file is the AI Unified Process record of the technical layers,
independent of how the team documents its architecture. The Layers table says which layer skill builds and tests
each technical layer: `/use-case-implement` runs the Skill column bottom-up, `/use-case-test` runs the Test skill
column from the integration layer up, and `/use-case-coverage` searches for the markers in the last table.

**Last updated:** 2026-12-14

## Layers

| Layer       | Technology                                                                                              | Skill | Test skill | Location                              |
|-------------|---------------------------------------------------------------------------------------------------------|-------|------------|---------------------------------------|
| Migration   | –                                                                                                       | –     | –          | –                                     |
| Persistence | –                                                                                                       | –     | –          | –                                     |
| Client      | –                                                                                                       | –     | –          | –                                     |
| Service     | TypeScript calculation module (pure functions, runs in the browser), Zod 4 input schemas, Vitest        | –     | –          | `src/calc/`                           |
| API         | –                                                                                                       | –     | –          | –                                     |
| UI          | React 19 + Vite + TypeScript single-page app, React Router 8, nuqs 2, i18next + react-i18next, Vitest + Testing Library | –     | –          | `src/layout/`, `src/routes/`, `src/ui/`, `src/utils/`, `src/locales/` |
| E2E         | Playwright (Chromium, Firefox, WebKit)                                                                  | –     | –          | `e2e/`                                |

**Integration layer:**

| Use case offered through | Tested in | Test skill |
|--------------------------|-----------|------------|
| UI                       | UI        | –          |
| Service                  | Service   | –          |

A layer the project does not have is marked `–` in every column (a UI layer in a REST service). The Integration
layer table keeps a row only when the project has that layer — a REST service drops the UI row, a Vaadin Flow
project without a service layer drops the Service row. Its Test skill column names
what the Layers table names for the layer in Tested in (`–` while the skill is not installed). A use
case is tested in the first row its `**Layers:**` line names, or in the first row when it has no such line. That layer's tests run in process against the real database
and exercise every layer below it, so `/use-case-test` runs its test skill and the ones above it and writes no tests
of their own for the layers below unless a run names them (`/use-case-test UC-001 persistence`).

**E2E scope:** Use cases and test cases

`Use cases and test cases`: `/use-case-test` adds a browser test to every use case offered through the UI, and
`/test-case-implement` automates the TC-* journeys. `Test cases only`: browser tests are written for the journeys
alone, and a use case is tested in its integration layer. A project without an E2E layer drops the line.

**Why there is no backend.** Fintools has no accounts (C-004), stores no input or result on a server or in browser
storage (C-005), and runs every calculation in the investor's browser (NFR-007). So there is no Migration,
Persistence, Client, or API layer. The app is a static single-page app, and its only state is the page address
(FR-010) and the remembered theme choice (ADR-003). The use cases name no secondary actors, so the project calls no external system.

**The Service layer runs in the browser.** In this project, the Service layer is a pure TypeScript calculation
module under `src/calc/`. It holds the business rules (rate conversion, time to target, required capital), has no
dependency on React, and is unit-tested on its own against the reference formulas of the business rules
(UC-001 BR-003, UC-002 BR-002; NFR-001, NFR-002). The UI calls it directly, in the same process. There is no API
between them.

**This combination is outside the layer catalog.** The catalog expects a client-side UI to reach the service
through an API layer. Here there is no server, so the UI imports the calculation module. There is no database
either, so "in process, real database" means this: UI component tests run in jsdom with the real calculation
module, and nothing is mocked. Because of that, the UI is its own integration layer. No layer skill is installed for
any of these layers, so `/use-case-implement` builds them from its own knowledge. `aiup-angular` and `aiup-nextjs`
were not chosen, because their skills build on an API layer.

**Libraries.** Use the latest release of each major version below. These were current on 2026-12-10:

| Library      | Version | Used for                                                                                                 |
|--------------|---------|----------------------------------------------------------------------------------------------------------|
| React        | 19.x (19.3.1) | Components                                                                                         |
| React Router | 8.x (8.5.4)   | Routes: one route per calculator, in a browser router with no server rendering                     |
| nuqs         | 2.x (2.10.3)  | Search-param state: the calculator inputs live in the page address (FR-010, C-005), through the `nuqs/adapters/react-router/v8` adapter |
| Zod          | 4.x (4.6.7)   | Input validation: the schemas of the calculator inputs (BR-001, FR-008)                            |
| Fontsource   | 5.x           | Self-hosted fonts, Pixelify Sans and IBM Plex Mono, so that no font request leaves the app (NFR-007)   |
| i18next      | 27.x (27.2.15) | Texts in Portuguese (Brazil) and English (FR-016, C-003, UC-003); current on 2026-12-19                |
| react-i18next | 18.x (18.0.3) | The React binding of i18next: components read their texts in the current language; current on 2026-12-19 |

The Zod schemas are part of the calculation module, because the input rules are business rules. The UI only maps a
failed check to the message shown at its field. The UI never stores inputs in `localStorage`, `sessionStorage`,
or cookies (C-005). Besides the page address, the only state that outlives a render is the theme choice, kept in
`localStorage` (ADR-003).

**Texts in two languages.** Every text the investor reads comes from a JSON file per language, bundled into the
app: `src/locales/pt.json` for Portuguese (Brazil) and `src/locales/en.json` for English. The language codes are
`pt` and `en`, the first part of a browser language (UC-003 BR-002); `pt` is the default and the fallback. Both files
are in the bundle, so the first paint is already in the right language and no text request leaves the app (NFR-007).
Only words are translated: amounts and rates keep the pt-BR formatting of `src/utils/` in both languages (C-003,
UC-003 BR-001). How the starting language is detected and where the language choice is kept are left to TASK-27 and
TASK-28; keeping the choice in browser storage needs its own decision first (ADR-003).

**E2E covers the browsers of C-002.** Playwright runs Chromium, Firefox, and WebKit (Safari's engine) at a desktop
viewport and at a 360 CSS px mobile viewport (NFR-005).

## Module layout

A single flat Vite application at the repository root, with no workspace and no backend:

| Path           | Layer   | Holds                                                                                              |
|----------------|---------|----------------------------------------------------------------------------------------------------|
| `src/layout/`  | UI      | The app shell around every route (header, navigation between the calculators, footer). It hosts the nuqs adapter, which needs the router context |
| `src/routes/`  | UI      | The route components, one per calculator. Each reads and writes its inputs as search params with nuqs |
| `src/ui/`      | UI      | Presentational components only (`*.tsx`): the design system components such as the button, input fields, results, estimate notice, each with its own stylesheet (`*.css`) when it has one, and their component tests (`*.test.tsx`) |
| `src/utils/`   | UI      | Pure functions and constants the components and routes share: digit handling, pt-BR formatting and wording, problem messages, and their unit tests (`*.test.ts`). No React, no router, no nuqs |
| `src/calc/`    | Service | Pure calculation functions, the Zod input schemas, and their Vitest unit tests (`*.test.ts`). No React, no router, no nuqs |
| `src/router.tsx` | –     | The route table: wires `layout` to the route components. It sits above the chain, with the entry point |
| `src/main.tsx` | –       | Entry point: creates the browser router from the route table and mounts it                         |
| `e2e/`         | E2E     | Playwright browser tests (`*.spec.ts`)                                                             |

**Dependency direction:** `layout → routes → ui → utils → calc`. Each folder imports only from the folders to its right,
never from the left. `calc` imports nothing from the app.

## Commands

| Purpose                     | Command              |
|-----------------------------|----------------------|
| Run locally                 | `npm run dev`        |
| Build                       | `npm run build`      |
| Lint                        | `npm run lint` (`npm run lint:fix` applies fixes) |
| Format                      | `npm run format` (`npm run format:check` only checks) |
| All checks                  | `npm run check` (lint, format check, build, tests) |
| Unit and component tests    | `npm test`           |
| Integration tests           | `npm test` (UI component tests with the real calculation module) |
| End-to-end tests            | `npx playwright test` |

The `typescript` package in `package.json` is an alias of TypeScript 6, because typescript-eslint does not support
TypeScript 7 yet. `tsc` is still TypeScript 7, installed as `@typescript/native`. Remove the alias once typescript-eslint
supports TypeScript 7. A Husky pre-commit hook runs lint-staged, which lints and formats the staged files, and a pre-push
hook runs `npm run check`.

## Markers

Each layer skill keeps its own rows here: on every run it checks that the rows for its layer match its marker
reference and corrects them. Do not edit the rows by hand; rerun the layer skill instead.

| Layer | Skill | Kind | Marker to grep for |
|-------|-------|------|--------------------|
| All   | –     | Code | `// UC-XXX BR-YYY:` directly above the method, query condition, or validator that enforces the rule |
