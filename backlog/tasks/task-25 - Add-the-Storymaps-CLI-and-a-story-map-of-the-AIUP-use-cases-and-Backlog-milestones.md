---
id: TASK-25
title: >-
  Add the Storymaps CLI and a story map of the AIUP use cases and Backlog
  milestones
status: Done
assignee:
  - '@claude'
created_date: '2026-12-19T09:39:31Z'
updated_date: '2026-12-19T09:56:29Z'
labels: []
dependencies: []
references:
  - https://storymaps.io/developers
  - https://storymaps.io/docs/cli/command-reference
documentation:
  - docs/storymap.yml
type: chore
ordinal: 25000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The milestones m-0 and m-1 and the tasks TASK-2 and TASK-5 point at a Fintools story map (docs/fintools.storymap.md) that was never committed, so the slices R1 and R2 have no map to read them from. The Storymaps CLI (storymaps.io/developers) keeps a story map as a YAML file next to the code that people and agents can validate, diff and later sync with the storymaps.io board. Install it locally (as a dev dependency, not globally) so every clone gets the same version, and write the map from the existing AIUP specs (actors, UC-001, UC-002, FRs) and Backlog (milestones as slices, tasks as cards).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 storymaps is a devDependency in package.json and runs through npm scripts, with no global install
- [x] #2 docs/storymap.yml has the two actors of docs/use_cases.puml as users, the activities named by milestones m-0 and m-1, and one slice per milestone (R1, R2)
- [x] #3 Every card carries tags with its UC and TASK ids, plus the FR ids its use case step or flow realizes, and its status matches the Backlog status of its task
- [x] #4 npm run storymap:validate reports the map as valid without network access
- [x] #5 Prettier does not reformat the story map file written by the CLI
- [x] #6 README lists the story map commands; TASK-2 and TASK-5 reference docs/storymap.yml instead of the missing docs/fintools.storymap.md
- [x] #7 CLAUDE.md asks for agreement on the story map during planning, before implementation starts, and for card statuses to follow their tasks
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. npm install -D storymaps (1.5.0), no global install.
2. Write docs/storymap.yml offline (no id/site): users = actors of use_cases.puml, activities = the ones named by m-0/m-1, slices R1/R2 = milestones, cards from UC steps/flows tagged UC/FR/TASK ids, status from Backlog.
3. npm scripts storymap:validate and storymap:status (both offline).
4. Prettier: docs/ is already in .prettierignore, no change needed.
5. README section; doc refs on TASK-2/TASK-5 point at docs/storymap.yml.
6. No init/push to storymaps.io without user approval.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
- storymaps validate accepts the file without id/site; storymaps status reads the local file (no network).
- npx prettier --check docs/storymap.yml passes because docs/ is ignored.
- npm run check passes (136 tests).
- package-lock: npm install also moves @typescript/native 7.0.2 -> 7.1.2. This drift predates the change: a plain npm install on the committed lockfile does the same, and node_modules already had 7.1.2.
- npm audit: storymaps depends on diff 6-8.0.2, 2 low-severity advisories (dev-only).
- Milestones m-0/m-1 still mention docs/fintools.storymap.md in their description; the milestone CLI cannot edit descriptions.
- Cross-cutting tasks without a use case (look, theme, tooling: TASK-1, 8-12, 14-23) are not cards.

- Published with user approval: npx storymaps push -f docs/storymap.yml created https://storymaps.io/u7351pqr and wrote id: u7351pqr into the file. storymaps diff reports no differences. The map is unlocked.

- User asked to extend scope: CLAUDE.md now has a Story map section with the planning flow (pull, change, validate, show diff, wait for agreement, then Backlog tasks, then push).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Added the Storymaps CLI as a dev dependency and docs/storymap.yml, a story map built from the AIUP specs and Backlog: actors as users, milestone activities, R1/R2 slices = m-0/m-1, cards per use case step/flow tagged with UC, FR and TASK ids and status from Backlog. npm run storymap:validate and storymap:status work offline; README documents them; TASK-2/TASK-5 now reference the new file. Published with user approval at https://storymaps.io/u7351pqr (unlocked). CLAUDE.md now requires agreeing on the story map when planning, before implementation. The map content is reconstructed from the specs, since the original docs/fintools.storymap.md was never committed. Follow-ups: milestones m-0/m-1 still name docs/fintools.storymap.md (no CLI edit); stack.md does not list the storymap commands; the lockfile also moves @typescript/native 7.0.2 -> 7.1.2 (pre-existing drift).
<!-- SECTION:FINAL_SUMMARY:END -->
