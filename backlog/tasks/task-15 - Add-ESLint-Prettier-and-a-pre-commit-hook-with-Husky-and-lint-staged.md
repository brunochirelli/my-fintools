---
id: TASK-15
title: Add ESLint, Prettier and a pre-commit hook with Husky and lint-staged
status: Done
assignee:
  - '@claude'
created_date: '2026-12-14T15:41:50Z'
updated_date: '2026-12-14T15:42:59Z'
labels: []
dependencies: []
references:
  - CODING_STANDARDS.md
  - ARCHITECTURE_STANDARDS.md
documentation:
  - docs/architecture/stack.md
type: chore
ordinal: 15000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The project has no linter or formatter, so code style and React mistakes are only caught by hand. A pre-commit hook keeps every commit linted and formatted.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 npm run lint runs ESLint on the project and passes
- [x] #2 npm run format:check passes with Prettier, which never rewrites backlog/ or docs/ specification files
- [x] #3 A commit runs lint-staged through a Husky pre-commit hook: staged files are linted and formatted, and a lint error stops the commit
- [x] #4 npm run build still type-checks with TypeScript 7, and npm test passes
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Run installs and checks on the Node version of .nvmrc (lint-staged needs >=22.22.1).
2. Alias typescript to @typescript/typescript6 for typescript-eslint; keep TypeScript 7 as @typescript/native for tsc.
3. ESLint 10 flat config with plugins that support it; Prettier matching the current style.
4. husky init, pre-commit runs lint-staged.
5. Add scripts, update Commands in docs/architecture/stack.md, format the codebase, verify the hook in a scratch copy.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
eslint-plugin-react and jsx-a11y left out: they do not declare ESLint 10 support.
Type-aware linting (projectService) is not enabled.
Hook verified with real commits in a scratch copy: a lint error blocked the commit, formatting was fixed and committed; it also ran on Node 22.17.1, below lint-staged's declared >=22.22.1.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Added ESLint 10 (flat config), Prettier and a Husky pre-commit hook running lint-staged. typescript is aliased to TypeScript 6 for typescript-eslint; tsc stays TypeScript 7. Formatted the codebase once. Fixed one no-empty error in useTheme.ts. Lint, format check, build and 95 tests pass.
<!-- SECTION:FINAL_SUMMARY:END -->
