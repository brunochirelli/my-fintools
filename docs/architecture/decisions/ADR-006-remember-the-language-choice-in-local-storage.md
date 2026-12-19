# ADR-006: Remember the language choice in localStorage

**Status:** Accepted
**Date:** 2026-12-19
**Requirements:** C-005, NFR-007, FR-018

## Context

- The investor can switch every text between Portuguese (Brazil) and English (FR-016, ADR-005). The choice must be
  kept between visits, also after the browser is closed, and come before the browser's preferred languages (FR-018,
  UC-003 BR-004).
- C-005 forbids storing an investor input or result on a server or in browser storage. NFR-007 forbids any network
  request that carries one. The language choice is neither an input nor a result.
- ADR-003 keeps the theme choice in `localStorage` and says that any further use of browser storage needs its own
  decision. This is that decision, and it follows the same pattern.

## Decision

- Keep the language choice in `localStorage` under the key `fintools.language`, with the value `pt` or `en`.
- Write it only when the investor uses the language switch. Until then, store nothing, and pick the starting language
  from the browser's preferred languages on every visit (UC-003 BR-002).
- Store nothing else. Investor inputs and results stay out of browser storage (C-005), and no request carries the
  choice (NFR-007).
- Treat unavailable or blocked storage, or a stored value other than `pt` or `en`, as no stored choice; the switch
  keeps working until the page is closed (UC-003 A2).

## Consequences

- The choice survives reloads and new visits in the same browser. It does not travel with a shareable link, which
  holds inputs only (UC-003 BR-005).
- Browser storage now holds two display settings, the theme and the language. Any further use still needs its own
  decision, checked against C-005.
- The storage key is written in one place, the language hook of the app shell. Unlike the theme, no script in
  `index.html` reads it: the texts are bundled (ADR-005), so the first render is already in the chosen language.
- **Alternatives considered:**
  - Keep the choice in memory only: no storage decision needed, but FR-018 asks for the choice on the next visit.
  - i18next-browser-languagedetector: it also reads cookies and the query string by default, and BR-002 needs only
    the first part of the browser languages; the hook is a few lines.
