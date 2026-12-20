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
<!-- backlog.md-instructions-version: 2.0.0 -->
<h2>Backlog.md</h2>
<p>This project uses Backlog.md for tasks (plans, acceptance criteria, Q&amp;A), drafts, milestones, docs and project decisions.</p>
<ul>
<li><code>backlog agent-instructions</code> — Start here for Backlog work.</li>
<li><code>backlog &lt;command&gt; --help</code> — Commands and options (record changes via CLI only).</li>
</ul>
<!-- BACKLOG.MD GUIDELINES END -->
