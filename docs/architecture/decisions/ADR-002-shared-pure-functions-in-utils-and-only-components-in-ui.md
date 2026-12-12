# ADR-002: Keep shared pure functions in src/utils/ and only JSX components in src/ui/

**Status:** Accepted
**Date:** 2026-12-12
**Requirements:** C-003

## Context

- Amounts, rates and texts follow the pt-BR format and language (C-003). The code for this is digit handling,
  number formatting, the wording of the time to target, and the problem messages.
- That code was in `src/ui/`, mixed with the components, although it renders nothing and a route also uses it.
- The architecture standards ask components to focus on presentation and delegate logic to dedicated modules.
- ADR-001 orders the source as `src/layout/` → `src/routes/` → `src/ui/` → `src/calc/`. This decision adds a folder
  to that order. The rest of ADR-001 stands.

## Decision

- `src/ui/` holds only JSX components and their component tests.
- `src/utils/` holds the pure functions and constants that components and routes share, and their unit tests. It
  imports no React, no router, and no nuqs.
- The dependency order is `src/layout/` → `src/routes/` → `src/ui/` → `src/utils/` → `src/calc/`. Each folder
  imports only from the folders to its right.
- Business rules of the calculation and the input schemas stay in `src/calc/`.

## Consequences

- The pt-BR formatting functions are in one place and can be tested without rendering a component.
- A new helper goes in `src/utils/`, even when only one component uses it.
- The full dependency order is in this ADR and in `docs/architecture/stack.md`; ADR-001 shows it without
  `src/utils/`.
- **Alternatives considered:** keep the helpers in `src/ui/` next to the components that use them. Rejected because
  it mixes components with code that renders nothing.
