# ADR-001: Build Fintools as a static React 19 single-page app with an in-browser calculation module and no backend

**Status:** Accepted
**Date:** 2026-12-10
**Requirements:** C-001, C-002, C-004, C-005, NFR-007, NFR-001, NFR-002, FR-010

## Context

- Fintools is a responsive web app. It runs in desktop and mobile browsers with nothing to install (C-001).
- It must work in the latest two versions of Chrome, Safari, Firefox and Edge (C-002).
- No function needs an account (C-004).
- Nothing an investor enters, and no result, is stored on a server or in browser storage. The inputs persist only in
  the page address (C-005, FR-010).
- No network request may carry an input value or a result, apart from the request for the page itself. Every
  calculation runs in the investor's browser (NFR-007).
- The results must match the reference formulas that the business rules state: to the cent for the required
  capital (NFR-001, UC-002 BR-002), and to the month for the time to target (NFR-002, UC-001 BR-003). The
  calculation rules therefore need tests of their own, independent of the UI.

Together, these leave the system nothing to do on a server except deliver static files. The AIUP layer catalog
expects a client-side UI to reach a service through an API layer. That doesn't apply here. The layers are recorded in
`docs/architecture/stack.md`.

## Decision

- Build Fintools as a static single-page app with React 19, Vite and TypeScript, using the latest 19.x release.
- The app has no backend: no database migration, no persistence, no client for external systems, and no API.
  The server only delivers the built static files.
- Use React Router 8 for the routes, with one route per calculator. Run it as a browser router, with no server
  rendering.
- Keep the calculator inputs in the page address as search params, with nuqs 2 and its `react-router/v8` adapter
  (FR-010). Never write inputs or results to `localStorage`, `sessionStorage`, or cookies (C-005).
- Put the calculation rules in a pure TypeScript module, `src/calc/`, which acts as the service layer. It holds:
  - the rate conversion, the time to target, and the required capital;
  - the Zod 4 schemas that validate the inputs.

  The module imports no React, no router, and no nuqs.
- Arrange the source by dependency: `src/layout/` → `src/routes/` → `src/ui/` → `src/calc/`. Each folder imports
  only from the folders to its right.
- Test with:
  - Vitest for the calculation module;
  - Vitest and Testing Library for the UI components, which run in jsdom against the real calculation module;
  - Playwright for browser tests, on Chromium, Firefox and WebKit.

## Consequences

- No input or result can leave the browser through an application server, because there is none (NFR-007, C-005).
  The page address is the only state that outlives a render.
- Hosting is a static file host. HTTPS (NFR-008) is a hosting choice, not application code.
- The calculation module is tested directly against the reference formulas of UC-002 BR-002 and UC-001 BR-003
  (NFR-001, NFR-002), and UI changes don't touch those tests. No source outside the specification checks the
  formulas themselves.
- The UI is its own integration layer: its component tests use the real calculation module and mock nothing.
- Playwright's WebKit stands in for Safari in the browser tests (C-002).
- No AIUP layer skill covers this stack. `/use-case-implement` builds the layers from its own knowledge, and
  `/use-case-test` skips every layer whose Test skill is `–` in the stack file until a test skill is installed or
  written.
- If a future requirement needs server-side data, such as saved scenarios (out of scope in the vision), this
  decision is superseded.
- **Alternatives considered:**
  - Next.js static export and Angular: their AIUP layer plugins (`aiup-nextjs`, `aiup-angular`) build on an API layer,
    which this project doesn't have.
  - SvelteKit with its static adapter: it would also meet the constraints, but the team chose React.
