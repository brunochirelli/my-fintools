---
id: TASK-16
title: Run the full checks in a pre-push hook
status: Done
assignee:
  - '@claude'
created_date: '2026-12-14T15:49:25Z'
updated_date: '2026-12-14T15:49:43Z'
labels: []
dependencies: []
documentation:
  - docs/architecture/stack.md
type: chore
ordinal: 16000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The pre-commit hook only lints and formats staged files, so a type error or a failing test can still be pushed.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 npm run check runs lint, the format check, the build and the tests
- [x] #2 A push is stopped by a Husky pre-push hook when npm run check fails
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Add the check script to package.json.
2. Add .husky/pre-push running it.
3. Record it in stack.md and README.
4. Verify with real pushes to a bare repository in a scratch copy.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Verified with pushes to a bare repository in a scratch copy: passing push accepted, failing test rejected. The repository has no git remote yet, so the hook does not run until one is added.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Added npm run check (lint, format check, build, tests) and a Husky pre-push hook that runs it. Recorded in stack.md and README.
<!-- SECTION:FINAL_SUMMARY:END -->
