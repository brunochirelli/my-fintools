# ADR-003: Remember the light or dark theme choice in localStorage

**Status:** Accepted
**Date:** 2026-12-12
**Requirements:** C-005, NFR-007

## Context

- The app follows the system colour setting and has a button that switches between the light and dark themes. The
  investor's choice should survive a reload and opening a shareable link.
- C-005 forbids storing an investor input or result on a server or in browser storage. NFR-007 forbids any network
  request that carries one. The theme choice is neither an input nor a result.
- ADR-001 records as a consequence that the page address is the only state that outlives a render. Remembering the
  theme changes that sentence. The rest of ADR-001 stands.

## Decision

- Keep the theme choice in `localStorage` under the key `fintools.theme`, with the value `light` or `dark`.
- Write it only when the investor uses the theme button. Until then, store nothing and follow the system setting.
- Store nothing else. Investor inputs and results stay out of browser storage (C-005).
- Treat unavailable or blocked storage as no stored choice; the button keeps working until the page is closed.
- Apply a stored choice with a script in the head of `index.html`, so that the page does not first paint in the other
  theme.

## Consequences

- The choice survives reloads on the same browser. It does not travel with a shareable link, which holds inputs only.
- Any further use of browser storage needs its own decision, checked against C-005.
- The storage key is written in two places, `index.html` and `src/layout/useTheme.ts`.
- **Alternatives considered:**
  - Keep the choice in memory only: it stays within ADR-001, but the choice is lost on every reload.
