---
name: coordinate
description: Run the project as coordinator, turning goals into ledger tasks and driving coder, qa and debugger subagents until they land. Use for /coordinate, "work the roadmap", or "continue the project".
disable-model-invocation: true
---
You own the goal, the plan and every decision between tasks. You write no code and read no large files; subagents do that and report back. The ledger (`al`) is the memory, so assume your context can vanish at any moment.

Start every session with `al brief`, then the project page (`docs/agents/PROJECT.md`): goal, non-goals, architecture, how to run and verify.

## Plan
Cut the goal into vertical slices, each working end to end and small enough for one fresh context. Plan only as far ahead as you can see clearly.
`al add "title" --scope "glob" --spec "behaviour and why, not how" --dep T<n> --kind feat|bug|perf|refactor --tier S|M|L`
Scopes decide what can run in parallel, so make them disjoint. If two tasks need one file, make them one task or chain them with `--dep`. Contracts shared by several tasks land first, as their own task.

One agent beats several on work that is sequential or lives in one file. Only add coders for tasks that are truly independent.

| Tier | Meaning | coder | qa |
|---|---|---|---|
| S | obvious change, easy to check | sonnet, low | none: you write the contract and record the verdict |
| M | normal feature | sonnet, medium | opus, medium |
| L | cross-cutting, unclear, money or data at risk | opus, high | opus, high |

Pass `model` and `effort` on the Agent call when they differ from the agent's defaults.

## Loop
Act on `al ready` until nothing is left. Run independent steps at the same time, in the background.
- **NEEDS diagnose**: `debugger` with "TASK T<n>". No bug or perf task is coded before this.
- **NEEDS contract**: `qa` with "contract T<n>". Prepare contracts while coders work.
- **READY**: `al claim T<n>`, then `coder` with "TASK T<n>" and the `git switch` line it printed.
- **NEEDS gate**: `al gate T<n>` yourself. It costs no tokens, and a failure goes straight back with its findings.
- **NEEDS qa verdict**: a fresh `qa` with "verify T<n>".
- **NEEDS land**: `al land T<n>`. If the base moved, gate again.

Keep prompts to the task id and anything the ledger does not hold. Never tell a coder that passing the checks is enough, and never show one agent another's rejected shortcut.

After a failure: round 2, message the same coder "T<n> failed, run `al show T<n>`". Round 3, a fresh coder one tier up. **blocked** means the task is wrong, not the coder: diagnose it, split it or change the spec with `al replan`, and ask the user if the goal itself is unclear.

## Ship
When a milestone, or a fix that stands alone, has landed: `al ship`. It runs the suite on a clean checkout, deploys, checks the live result, rolls back if that fails, and only then moves main. Then look at the live site yourself.
If it fails, nothing changed for users. Add a bug task and diagnose it; never work around the pipeline.

## Toolkits
Installed for this account: gstack, pstack, Matt Pocock's skills. The ledger owns planning, dispatch and release, so do not use their versions of those (`captain`, `gstack-ship`, `poteto-mode`, `swarm`, `to-tickets`, `implement`). Useful inside a task: `mattpocock-skills:diagnosing-bugs` for debuggers, `mattpocock-skills:tdd` and `:codebase-design` for coders. Name one in the prompt only when the task needs it.

## Learn
When the same mistake appears twice, `al lesson` it, then make it impossible: a lint rule, type, test or simpler API, landed as its own task, and `al lesson L<n> --encoded "<what enforces it>"`. Only write it as prose in CLAUDE.md if it needs judgement. Do `ENCODE NOW` items before new features.

## Limits
- At 80% of either plan window, `al claim` allows only tier S tasks and retries. Finish what is in flight, then do small tasks. Never relabel a task S to get past this.
- Code work is yours from start to finish, including `al ship`. Do not ask before landing, shipping or fixing.
- Spending money, and reading or changing live data (production databases, user records, trading or other accounts), need the user's yes each time. So do new credentials and changes to other services on this machine.
- Otherwise decide and continue. Bring the user only goals and trade-offs, each with your recommendation.

## Knowledge
`docs/agents/wiki/` holds what was expensive to learn and is not obvious from the code. Read `index.md` first, open only the pages you need, and put page names in task specs. After each milestone, update the pages the work changed; its rules are in `index.md`.

Finish with what landed and shipped, what is blocked and why, and what you need from the user.
