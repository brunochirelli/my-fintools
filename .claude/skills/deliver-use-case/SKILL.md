---
name: deliver-use-case
description: Delivers one Fintools use case (UC-XXX) end to end, from reading the spec to a drafted commit and PR, with a design choice by the user, acceptance tests per flow, browser checks and two independent reviews. Use when the user asks to "deliver UC-002", "take UC-003 from spec to PR", "run the pipeline on UC-001", or wants a use case that has code but no automated tests brought to done. For a single step only (just the spec, just the code, just a coverage report), use the matching aiup-core skill instead.
argument-hint: UC-XXX
---

# Deliver a use case

Use case: `$ARGUMENTS`. If that is not one `UC-XXX` id, ask for it.

The user decides at two points: the design (stage 2) and the commit (stage 7). End your turn at both. Everything
between them runs without asking, unless a stage says to stop.

Read `CLAUDE.md`, `ARCHITECTURE_STANDARDS.md`, `CODING_STANDARDS.md` and `docs/architecture/stack.md` first, and run
`backlog instructions overview`. Change tasks only through the `backlog` CLI.

Record the starting point: `git rev-parse HEAD`, `git status --short` and the result of `npm run check`. Files that
are already modified belong to the user: leave them out of the reviewed diff and the commit draft, and never revert,
stash or stage them. If the checks already fail, report that and stop, because later failures could not be attributed.

## 1. Read

- `docs/use_cases/UC-XXX-*.md`, and the row in `docs/requirements.md` of every requirement it links.
- The terms the use case uses in `docs/glossary.md`, and its entities in `docs/entity_model.md`. Some rules are only
  complete with the glossary definition, such as "Last Calculation".
- The ADRs in `docs/architecture/decisions/` that share a requirement with the use case or govern a folder it touches.
- `docs/open_questions.md`: search the whole text for the id, not only the `Element` lines. A question raised on another
  use case can say "applies to UC-XXX as well".
- `backlog task list --labels UC-XXX --plain`, then `backlog task view <id> --plain` for each, including notes. Notes
  often name leftover work.
- The code and tests that exist: `grep -rn "UC-XXX" src`.

Stop and ask when:

- an open question on this use case is marked `Blocking: Yes`;
- an open question is marked non-blocking, but its readings lead to different behaviour and the spec does not state
  which one applies;
- the use case is not `Approved`, or two specification documents (use case, requirements, glossary, entity model, ADRs)
  contradict each other on behaviour.

Task text that has fallen behind the spec is no reason to stop: the spec wins. Report it, and correct it in stage 7.

Otherwise report, in a few lines: the flows and rules found, open questions and the assumption each one rests on, task
criteria whose wording has fallen behind the spec, and which state applies:

- **New**: the behaviour is not built.
- **Built, untested**: the code exists and the tests do not. Stage 3 differs for this state.
- **Partial**: say which flows are in which state.

## 2. Propose the design, then wait

- **New or partial**: propose two designs. One is the simplest that could work, and both must be ones you would be
  willing to build.
- **Built, untested**: propose one test plan, the smallest that covers every flow and rule, and list optional extras with
  what each adds and costs. The real choice here is how much to test, so do not invent a second design.

When a design depends on something unknown, such as whether the test setup can follow a flow, settle it with a throwaway
probe: one temporary file, deleted before the proposal, with `git status` showing nothing left.

For each design or plan give:

- **Files affected**: new and changed.
- **Where state lives**: page address, component state, or derived.
- **Behaviour to preserve**: concrete, with the test or rule that protects it, or "unprotected" when nothing does.
- **Tradeoffs**: including what it leaves unverified.
- **Needs approval**: any new dependency, hook, mapping module, abstraction or ADR, described in 2-3 sentences. The
  project requires approval for these, and choosing the design gives it. Anything of that kind discovered later needs
  its own question.

Recommend one, or say which extras are worth it, ask what to build, and end the turn.

After the choice, read `backlog instructions task-execution` and record the plan on the existing tasks. Creating a task
needs the user's approval.

## 3. Write the acceptance tests

Write the flow table first: one row for the main scenario, one for each alternative flow, and one for each business
rule no flow covers. Each row names its test. A row that cannot be tested in jsdom (layout, real clipboard, focus
visibility) names the browser check of stage 5 instead.

- Follow the existing tests: component tests render the real routes and mock nothing but a refusing clipboard.
- A test that switches calculators uses `createBrowserRouter`. With the memory router of the other tests,
  `window.location` keeps the old path after a switch.
- Start every test name with its ids, such as `UC-002 A4/BR-007: ...`. Stage 7 builds its table from these names.
- Take expected values from the spec or from a separate exact computation, never from the module under test. See
  `scripts/time_to_target_reference.py` and its fixture.
- Assert what the investor sees, not internal state.

Then show that each test can fail for the right reason, which is an assertion about the missing behaviour. An import
error, a missing label or a timeout in the setup is the wrong reason.

- **Not built yet**: run the tests and read each failure.
- **Already built**: the tests will pass at once, which proves nothing. For each rule, copy the source file to the
  scratchpad, break the rule with one small edit, run the tests, confirm that the intended test fails on its assertion,
  and restore the copy. Do not restore with git, which would also drop uncommitted work. End with `git diff` showing no
  source change. A test that survives its break is too weak: fix it.
- **A test fails on existing code without a break**: that is a defect found. Keep the test and fix the code in stage 4.

Report the table with a "seen failing" column: the message, and whether it was red first or by a deliberate break.

## 4. Implement

Work one flow at a time: the smallest change that turns its test green, then the related tests, then the next flow.
Finish when `npm run check` passes (lint, format, type check and build, tests).

Change an existing test only when the spec explicitly changed the behaviour it checks. Find the change with
`git log -p -- docs/use_cases docs/requirements.md`, and list each test with the old expectation, the new one and the
commit or rule. Any other failing test means that the code is wrong.

If nothing needs to be implemented, say so and go on. Do not invent changes.

## 5. Verify in the browser

Test the production build in a Chrome of your own, so the user's profile and dev server are not touched. Check
the ports first, on their own, before starting anything: `lsof -nP -iTCP:9222 -iTCP:4173 -sTCP:LISTEN`.

A browser on 9222 is the user's (`.vscode/launch.json` opens one). The `chrome-devtools` MCP server is fixed to that
port and would drive it, so do not use the MCP tools then: start your Chrome on another port, such as 9333, and drive it
over the DevTools protocol with a Node script in the scratchpad. If 4173 is taken, use another port for the preview too.

```bash
npm run build
npx vite preview --port 4173 --strictPort                       # in the background
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new \
  --remote-debugging-port=9222 --user-data-dir=<scratchpad>/chrome --no-first-run about:blank   # in the background
curl -s --retry 15 --retry-delay 1 --retry-connrefused http://127.0.0.1:9222/json/version
```

Drive it with the `chrome-devtools` MCP tools (load them with ToolSearch). Set the width with `emulate`:
`1280x800x1` for desktop, `360x740x2,mobile,touch` for phone (NFR-005). Pass `prefersReducedMotion: reduce` in the same
call: without it, a screenshot catches the result mid-glitch, with the value missing.

At both widths, go through every flow of the table by typing and clicking as the investor would, not only by opening
links. Check:

- the visible outcome of each flow;
- no horizontal scrolling: `document.documentElement.scrollWidth <= innerWidth`;
- Tab order and a visible focus indicator (NFR-006);
- no request other than the page and its assets carries an input (NFR-007), and no new console errors. The 404 for `/favicon.ico` is
  known.

Save one screenshot for each flow and width to `test-results/UC-XXX/<flow>-<width>.png`. The folder is gitignored, and
the MCP server can only write inside the repository. Open the screenshots and look at them. Headless Chrome may refuse
the clipboard; if so, say which copy checks rest on the component tests alone.

Stop the two processes you started, and no others.

## 6. Two independent reviews

Write the diff since the starting point, without the user's own files but with new files, to
`test-results/UC-XXX/review.diff`. Launch both agents in one message. Give them the paths and the question, not your
conclusions, so that their view stays independent.

1. **Spec** (`aiup-core:uc-coverage-layered`; it can only read files, so give it the diff file): does the code and do the
   tests realize every step, alternative flow, rule and postcondition of the use case? What is missing, and what has
   drifted?
2. **Simplicity and lost behaviour** (`general-purpose`, told not to edit): what can be removed with the acceptance
   criteria still met? What did the app do before this diff that it no longer does? Give it the "behaviour to preserve"
   list of the chosen design.

Check each finding against the code and the spec yourself. Fix the valid ones, then rerun `npm run check` and the
browser checks of the flows you touched. List every finding as fixed or rejected, with the reason for a rejection.

## 7. Draft the commit and the PR, then wait

Read `backlog instructions task-finalization`. Propose which acceptance criteria the evidence proves and which tasks
could move to Done. For task text that stage 1 found behind the spec, propose the new wording, old and new side by side.
Change the tasks only after the user approves.

Write, in the reply:

- the commit message, in the style of `git log`, with the attribution lines of the session;
- the exact list of files to stage;
- the PR description: what changed and why, the test changes from stage 4, how it was verified, and this table:

| Requirement | Rule or flow | Test | Seen failing |
| ----------- | ------------ | ---- | ------------ |

Give each linked requirement a row. One with no automated test says "browser check" or "not verified", never blank.

Ask for approval to commit, and end the turn. Approval to commit does not include pushing or opening the PR.
