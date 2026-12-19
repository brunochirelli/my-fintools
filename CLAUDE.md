# Fintools

Fintools is a financial planning tool that helps investors estimate when they can reach their financial goals based on their investments, interest rates, and target passive income.

We use AIUP (Artificial Intelligence Unified Process) by Simon Martinelli to guide the development and management, through Use Cases and executable specifications.

To handle the tasks and project management, we use Backlog.md.

Every implementation task should follow the Backlog.md workflow and guidelines, ensuring that it is properly created, executed, and finalized using the `backlog` CLI commands linked to requirements, glossary, entities, use cases, and other relevant project artifacts.

## Standards

- Architectural rules, how layers depend on each other and how data flows, see [ARCHITECTURE_STANDARDS.md](./ARCHITECTURE_STANDARDS.md).
- Code-level rules for writing components, hooks and modules, see [CODING_STANDARDS.md](./CODING_STANDARDS.md).

## Scope and simplicity

- Implement the smallest change that meets the acceptance criteria. Before adding a new hook, mapping module, abstraction or decision record, describe it in 2-3 sentences and wait for approval.

## Story map

[docs/storymap.yml](./docs/storymap.yml) is the plan of the releases, published at https://storymaps.io/u7351pqr. Slices are Backlog milestones, cards are use case steps or alternative flows tagged with their UC, FR and TASK ids, and a card's status follows its task (To Do = planned, In Progress = in-progress, Done = done). The `notes` of the map hold the full conventions. Commands are in the README.

When planning a release, a use case or new tasks, agree on the story map before implementation starts:

1. Run `npx storymaps pull -f docs/storymap.yml --yes`, because the map may have been edited in the browser.
2. Change the map to show what the next releases will deliver: new cards with status `planned`, in the slice of their milestone, or in a new slice for a new milestone.
3. Run `npm run storymap:validate` and show the user `npx storymaps diff docs/storymap.yml`.
4. Wait for the user to agree on the map. Then create or update the Backlog milestones and tasks to match it, and add the TASK ids to the cards.
5. Push with `npx storymaps push -f docs/storymap.yml` only after the user agrees, because the push publishes the map.

When a task changes status, update the status of its cards in the same change.

<!-- BACKLOG.MD GUIDELINES START -->
<!-- backlog.md-instructions-version: 1.57.4 -->

<CRITICAL_INSTRUCTION>

## Backlog.md Workflow

This project uses Backlog.md for task and project management.

**At the beginning of each conversation in this project, run `backlog instructions overview` before answering or taking action. Re-read it only if you have not read it yet in the current conversation.**

Use the overview to decide whether to search, read, create, or update Backlog tasks.

Before task lifecycle actions, read the matching detailed guide:

- `backlog instructions task-creation` before creating or splitting tasks
- `backlog instructions task-execution` before planning, changing status or assignee, adding a plan or implementation notes, or implementing task work
- `backlog instructions task-finalization` before checking acceptance criteria, writing final summaries, or moving tasks to terminal statuses

Use `backlog <command> --help` before running unfamiliar commands. Help shows options, fields, and examples.

Do not edit Backlog task, draft, document, decision, or milestone markdown files directly. Use the `backlog` CLI so metadata, relationships, and history stay consistent.

</CRITICAL_INSTRUCTION>

<!-- BACKLOG.MD GUIDELINES END -->
