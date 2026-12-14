# ADR-004: Build the UI as a themeable design system, with each component owning its CSS

**Status:** Accepted
**Date:** 2026-12-14
**Requirements:** –

## Context

- No requirement in `docs/requirements.md` asks for theming. This is a decision about how the code is built.
- The app's look was written as global element and class rules in one stylesheet, `src/styles.css`. A button took
  its style from the element name and from classes set by each caller.
- The frontend is to be a themeable design system first: the look of a component can change with the theme
  without editing the component.
- ADR-002 keeps only JSX components and their tests in `src/ui/`.

## Decision

- A theme is a set of CSS custom properties (tokens), declared in `src/theme.css`. Components take colors and
  fonts from tokens only, never as literal values.
- A design system component lives in `src/ui/` with its own stylesheet beside it, named after it
  (`Button.tsx`, `Button.css`), and imports that stylesheet.
- Callers choose a look through the component's props, not through class names of their own.
- Composition goes from outer to inner: the outer component defines the spacing and sizing of the components
  inside it, in its own stylesheet, by selecting their root class. A component sets no outer margin of its own.
- `src/styles.css` holds only page-wide base styles: the box model, the page background, the focus indicator and
  scrolling.
- Components move one at a time, starting with the button.

## Consequences

- `src/ui/` now also holds stylesheets. This widens ADR-002; the rest of ADR-002 stands.
- Component class names are global, so each component prefixes its classes with its own name.
- The order of stylesheets in the bundle follows the imports, so `src/styles.css` must not restyle a component
  with a selector of equal specificity.
- **Alternatives considered:** keep all styles in `src/styles.css`. Rejected because a component's look could not
  be read, changed or reused together with the component.
