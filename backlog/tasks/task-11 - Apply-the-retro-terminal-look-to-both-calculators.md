---
id: TASK-11
title: Apply the retro terminal look to both calculators
status: Done
assignee:
  - '@claude'
created_date: '2026-12-12T11:31:44Z'
updated_date: '2026-12-12T11:37:27Z'
labels:
  - UC-001
  - UC-002
dependencies: []
references:
  - https://claude.ai/artifact/KWC7q5cXWKnjFX1fyYzGRi
documentation:
  - docs/use_cases/UC-001-calculate-time-to-target.md
  - docs/use_cases/UC-002-calculate-required-capital.md
priority: medium
type: feature
ordinal: 11000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The app is an unstyled form. After reviewing design mocks, the direction chosen is retro-modern: an old computer with modern glitch effects, one screen per calculator with inputs and result together. This task changes the look and layout only. The milestone path and the money/interest split shown in the mock are new scope, are not in any use case, and are left out.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Both calculators show inputs and result as two retro windows: side by side on wide screens, stacked on phones
- [x] #2 On a stacked layout, a calculation that produces a result brings the result into view
- [x] #3 Colours follow the system setting: phosphor green on dark, cream paper on light
- [x] #4 Glitch and scroll animations are off when the system asks for reduced motion
- [x] #5 Fonts are served by the app itself, with no request to a third party (NFR-007)
- [x] #6 No horizontal scrolling at 360 CSS px (NFR-005) and every control keeps a visible keyboard focus in reading order (NFR-006)
- [x] #7 Inputs, messages, result wording and shareable link behave as before; npm test and npm run build pass
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Add @fontsource/pixelify-sans and @fontsource/ibm-plex-mono (approved download), import the latin weights in main.tsx, record them in stack.md
2. Add src/ui/Window.tsx; move the navigation into the header in AppLayout
3. Lay out both routes as inputs window plus result window, with a waiting message while there is no result
4. Scroll the result into view after a calculation when it is below the fold
5. Rewrite styles.css: themes, grid and scanlines, windows, fields, glitch with reduced-motion guard
6. npm test, npm run build, then check in the browser at desktop and 360 px, light and dark
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
The navigation moved from below the content to the header, as in the mock. TASK-5 had kept it below because a UC-001 test fixed the Tab order to start at the inputs; that test now expects the two navigation links first, which is still reading order (NFR-006).
The menu markers are 01/02, not F1/F2 as in the mock, because no keyboard shortcut exists.

Pixelify Sans draws 5 almost like S, so result numbers use IBM Plex Mono; the pixel font is for titles, the menu logo and the Calcular button only. Its C can also look like O on low-density screens.
Verified: npm test (75 pass), npm run build, and the dev server in the built-in browser (dark and light, 360 and 800-1024 px, keyboard focus, scroll to result, no external requests, every animation and smooth scroll inside the no-preference media query). Not checked in Safari or Firefox; reduced motion was checked from the stylesheet rules, not by emulating the setting.

Correction: the pixel font is now used only for the logo and window bars. Titles, the Calcular button and the waiting prompt use IBM Plex Mono, because the pixel C read as O at normal screen density. The result bar was renamed RESULTADO.TXT (the pixel G read as Q). The scroll helper is the pure isBelowFold in src/utils (ADR-002); each route does the scrolling. Error states checked at 360 px in light theme.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Applied the retro terminal look to both calculators: header menu, an input window and a result window (side by side or stacked), system-driven dark and light themes, scanlines and a short glitch with reduced-motion guard, self-hosted fonts, and scroll to the result on stacked layouts.

Also added a waiting message in the empty result window. Inputs, messages, result wording and shareable link are unchanged. The UC-001 Tab-order test now includes the two menu links.

Left out as new scope: the milestone path and money/interest split.
<!-- SECTION:FINAL_SUMMARY:END -->
