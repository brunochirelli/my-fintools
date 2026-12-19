---
name: deliver-use-case
description: Delivers one Fintools use case (UC-XXX) end to end, from reading the spec to a drafted commit and PR, with a design choice by the user, acceptance tests per flow, browser checks and an independent review. Use when the user asks to "deliver UC-002", "take UC-003 from spec to PR", "run the pipeline on UC-001", or wants a use case that has code but no automated tests brought to done. For a single step only (just the spec, just the code, just a coverage report), use the matching aiup-core skill instead.
argument-hint: UC-XXX
---

# Deliver a use case

Use case: `$ARGUMENTS`. If that is not one `UC-XXX` id, ask for it.

The user decides at two points: the design (stage 2) and the commit (stage 7). End your turn at both. Everything else
runs without asking, unless a stage says to stop.

Every step reads the whole conversation again, so a long session is the main cost of this skill. Use one session for
stages 1-2 and a new one for stages 3-7:

- If this session already holds other work, say once that a new session would be cheaper, then go on.
- If the tasks of the use case hold a plan headed `deliver-use-case UC-XXX` and are not Done, resume at stage 3: read
  the use case, that plan and the files it names, and skip stages 1 and 2.

Read `ARCHITECTURE_STANDARDS.md`, `CODING_STANDARDS.md` and the "Module layout" and "Commands" sections of
`docs/architecture/stack.md` first, and run `backlog instructions overview`. Change tasks only through the `backlog` CLI.

Record the starting point: `git rev-parse HEAD`, `git status --short` and the result of `npm run check`. When resuming,
take the commit and the user's files from the plan. Files that were already modified at the start belong to the user:
leave them out of the reviewed diff and the commit draft, and never revert, stash or stage them. If the checks already
fail, report that and stop, because later failures could not be attributed.

## 1. Read

Read the use case in full, and only the matching parts of everything else:

```bash
UC=UC-XXX
cat docs/use_cases/$UC-*.md
ids=$(grep -h '^\*\*Requirements:\*\*' docs/use_cases/$UC-*.md | grep -oE '(FR|NFR|C)-[0-9]{3}' | sort -u | paste -sd'|' -)
grep -E "^\| *($ids) " docs/requirements.md
grep -lE "^\*\*Requirements:\*\*.*($ids)" docs/architecture/decisions/*.md   # ADRs that share a requirement
grep -h '^# ' docs/architecture/decisions/*.md                              # titles of all ADRs
# open questions that name the use case anywhere and are not settled
awk -v uc=$UC 'BEGIN{RS="\n## ";ORS="\n\n"} $0 ~ uc && $0 !~ /\*\*Status:\*\* (Resolved|Withdrawn)/ {print "## " $0}' docs/open_questions.md
backlog task list --labels $UC --plain
grep -rn "$UC" src | cut -c1-160
npx storymaps pull -f docs/storymap.yml --yes   # the map may have been edited in the browser
grep -n "$UC" docs/storymap.yml
```

- **ADRs**: read the Decision section of those that govern a folder this use case touches, not the whole set.
- **Glossary and entity model**: grep `docs/glossary.md` and `docs/entity_model.md` for the terms the rules use. Some
  rules are only complete with the definition, such as "Last Calculation".
- **Tasks**: `backlog task view <id> --plain` for those not Done, including notes, which often name leftover work.
- **Story map**: the cards of this use case in `docs/storymap.yml`, with their slice and status. The conventions are in
  the "Story map" section of `CLAUDE.md`.
- **Code**: the files the grep names. Of an existing test file, read the helpers and one test as a pattern; list the
  names of the rest with grep.

The narrow reads can miss a contradiction. Open the full document when a part you read refers to something you have not
seen.

Stop and ask when:

- an open question on this use case is marked `Blocking: Yes`;
- an open question is marked non-blocking, but its readings lead to different behaviour and the spec does not state
  which one applies;
- the use case is not `Approved`, or two specification documents (use case, requirements, glossary, entity model, ADRs)
  contradict each other on behaviour.

Task text that has fallen behind the spec is no reason to stop: the spec wins. Report it, and correct it in stage 7.

Otherwise report, in a few lines: the flows and rules found, open questions and the assumption each one rests on, task
criteria whose wording has fallen behind the spec, flows with no card and cards whose status differs from their task,
and which state applies:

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
- **Story map**: the cards to add, change or move, as a diff of `docs/storymap.yml`, so the user sees what the next
  release delivers. A new card has status `planned` and sits in the slice of its milestone. Choosing the design is the
  agreement on the map that `CLAUDE.md` asks for.

Recommend one, or say which extras are worth it, ask what to build, and end the turn.

After the choice, read `backlog instructions task-execution` and record the plan on the existing tasks. Creating a task
needs the user's approval. Put the full plan on one task and a pointer to it on the others. Head it
`deliver-use-case UC-XXX` and make it enough for a session that knows nothing else:

- the chosen design and what the user approved with it;
- the start commit, and the files that were already modified then;
- the flows and rules to test, the files to create or change, and the behaviour to preserve;
- the open questions with their assumption, and the task text to correct in stage 7.

Apply the chosen map change to `docs/storymap.yml` with the TASK ids of the cards, run `npm run storymap:validate`, and
push it with `npx storymaps push -f docs/storymap.yml`.

Then end the turn: ask the user to run `/deliver-use-case UC-XXX` in a new session, which resumes at stage 3. Go on in
this session only if the user asked for that.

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

How much to check depends on the diff since the starting point:

- **App code changed**: at both widths, go through every flow the change can affect by typing and clicking as the
  investor would, not only by opening links. Save a screenshot for each, and look at those of the changed flows.
- **Only tests changed**: the component tests already cover the flows. Check only what they cannot, at both widths, on
  three states opened by link: a result, invalid inputs, and the largest values. Look at two or three phone screenshots.

In both cases check:

- no horizontal scrolling: `document.documentElement.scrollWidth <= innerWidth`;
- Tab order and a visible focus indicator (NFR-006);
- no request other than the page and its assets carries an input (NFR-007);
- no new console errors. The 404 for `/favicon.ico` is known.

Save screenshots to `test-results/UC-XXX/<flow>-<width>.png`. The folder is gitignored, and the MCP server can only write
inside the repository. Headless Chrome may refuse the clipboard; if so, say which copy checks rest on the component
tests alone.

Stop the two processes you started, and no others.

## 6. Independent review

Write the diff since the starting point, without the user's own files but with new files, to
`test-results/UC-XXX/review.diff`. Give a reviewer the paths, the questions and the "behaviour to preserve" list, not
your conclusions, so that its view stays independent.

- **Only tests changed**: one `general-purpose` agent gets both sets of questions.
- **App code changed**: two agents, launched in one message. `aiup-core:uc-coverage-layered` gets the spec questions (it
  can only read files), and `general-purpose` gets the others.

Questions on the spec: do the code and the tests realize every step, alternative flow, rule and postcondition? What is
missing, what has drifted, and which test name claims more than its assertions check?

Questions on simplicity and lost behaviour: what can be removed with the acceptance criteria still met? What did the app
do before this diff that it no longer does? Can a test fail at random, through timing or state left by another test?

Tell every reviewer:

- not to edit the repository, and not to connect to port 9222;
- that the deliberate breaks of stage 3 are done, with the list of them, and not to repeat them;
- to read only the use case, the diff and the code it exercises, and to report in at most 500 words, findings only.

Check each finding against the code and the spec yourself. Fix the valid ones, then rerun `npm run check` and the
browser checks of the flows you touched. List every finding as fixed or rejected, with the reason for a rejection.

## 7. Draft the commit and the PR, then wait

Read `backlog instructions task-finalization`. Propose which acceptance criteria the evidence proves and which tasks
could move to Done, with the new status of their cards. For task text that stage 1 found behind the spec, propose the new
wording, old and new side by side. Change the tasks and the cards only after the user approves, then run
`npm run storymap:validate`.

Write, in the reply:

- the commit message, in the style of `git log`, with the attribution lines of the session;
- the exact list of files to stage;
- the PR description: what changed and why, the test changes from stage 4, how it was verified, and this table:

| Requirement | Rule or flow | Test | Seen failing |
| ----------- | ------------ | ---- | ------------ |

Give each linked requirement a row. One with no automated test says "browser check" or "not verified", never blank.

Ask for approval to commit, and end the turn. After the commit, push the story map with
`npx storymaps push -f docs/storymap.yml`, so the board matches the commit. Approval to commit does not include pushing
the branch or opening the PR.
