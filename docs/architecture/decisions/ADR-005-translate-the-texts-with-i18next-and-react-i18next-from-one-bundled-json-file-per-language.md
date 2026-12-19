# ADR-005: Translate the texts with i18next and react-i18next, from one bundled JSON file per language

**Status:** Accepted
**Date:** 2026-12-19
**Requirements:** C-003, NFR-009, FR-016

## Context

- Fintools shows its texts in Portuguese (Brazil), the default, or in English (C-003, FR-016, UC-003). In each
  language, no text of the other language may appear (NFR-009).
- Only the words change: amounts and rates keep the pt-BR format in both languages (C-003, UC-003 BR-001). The pt-BR
  formatting, the wording of the time to target, and the problem messages are in `src/utils/` (ADR-002).
- UC-003 BR-002 picks the starting language from the first part of a browser language, `pt` or `en`.
- Fintools is a static single-page app with no backend (ADR-001). This decision keeps it so.
- Overlaps: ADR-002 decides the folders and stands; ADR-003 keeps the theme choice in `localStorage` and says any
  further use of browser storage needs its own decision.

## Decision

- Use i18next 27.x with react-i18next 18.x for every text the investor reads.
- Keep the texts in one JSON file per language, `src/locales/pt.json` and `src/locales/en.json`, with the same keys
  in both. Import both into the bundle as i18next resources; load no text over the network.
- The language codes are `pt` and `en`. `pt` is the default language and the fallback.
- Translate words only. Amounts, rates and other numbers are formatted by the pt-BR functions of `src/utils/` in
  both languages, never by locale formatting that follows the current language.

## Consequences

- Both languages are ready on the first paint: no text request, and no moment in the wrong language.
- A test can compare the keys of `pt.json` and `en.json`, which checks NFR-009 for every text with a key. A text
  written straight into a component escapes that check, so every text the investor reads gets a key.
- The wording of the time to target and the problem messages move from `src/utils/` into the JSON files; the number
  formatting stays in `src/utils/`. The Context of ADR-002, "texts follow the pt-BR … language", now describes the
  default language only.
- The bundle carries both languages. i18next and react-i18next are new dependencies (`docs/architecture/stack.md`).
- Not decided here: where i18next is initialised and where `src/locales/` sits in the dependency order (TASK-26),
  how the starting language is detected (TASK-27), and where the language choice is kept (TASK-28, which needs its
  own decision under ADR-003).
- **Alternatives considered:**
  - JSON files in `public/locales/`, fetched at runtime with i18next-http-backend: one request per language and a
    moment before the texts appear.
  - i18next-browser-languagedetector for detecting the language and keeping the choice: left to TASK-27 and
    TASK-28, because keeping the choice in browser storage needs its own decision under ADR-003.
