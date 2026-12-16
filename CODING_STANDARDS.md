# Coding standards

Code-level rules for writing components, hooks and modules. For where code lives and how layers talk to each other, see [ARCHITECTURE_STANDARDS.md](./ARCHITECTURE_STANDARDS.md).

## General

- Do not add comments explaining what the code does; the code should be self-explanatory.

- Keep code comments to a concise 'why', and leave out comments that only explain what the code does.

## React

- Do not use `useCallback` or `useMemo` without a clear performance reason.

- `useEffect` just to sync with external systems, not for general logic or state management.
  If reacts to users action, prefer handling it directly within the event handler rather than using `useEffect`.

- Avoid unnecessary re-renders by keeping state minimal and colocated with the components that actually need it.

- Prefer functional programming patterns over class-based components.

- Derive state and behavior from props and context rather than maintaining redundant internal state.

- Prefer to use `useReducer` for complex state management within components rather than multiple `useState` calls.

- One component exported per file.

## Styles

- Each component owns its stylesheet, named after it, and takes colors and fonts from the tokens in `src/theme.css` only.

- Composition goes from outer to inner: the outer component defines the spacing and sizing of the components inside it. A component sets no outer margin of its own.

- `src/styles.css` holds only page-wide base styles. No component styles and no composition.
