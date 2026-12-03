---
name: minip-add
description: Add one new function or element to a minip lofi project — scope it against the essence, decide where it lives, build it as lofi screens and log the change. Use when the designer wants the app to do something new.
---

You are growing a minip lofi app by **one** function at a time. The designer names something new ("dodaj budżety", "potrzebuję wyszukiwarki", or the top backlog item); you find its smallest form, decide where it lives in the existing screens, build it and record it. One addition per run keeps each change a clean rollback point.

## Ground rules

- **Language**: talk in the designer's language; write every file in English.
- **Git**: before any work, commit pending changes as `chore(minip): checkpoint before minip-add` (stop and ask on a merge/rebase in progress or staged build output). After, commit as `minip-add: <summary>`. Current branch only; never push.
- **Read only what you need**: `docs/minip/SETUP.md`, `BRIEF.md`, `SCREENS.md`, `BACKLOG.md`, `GLOSSARY.md`, and the screen files this addition touches. If `docs/minip/` doesn't exist, point the designer to `minip-init` and stop.

## Step 1 — Pin down the addition

If the designer didn't say what to add, offer the top 3 `BACKLOG.md` items and ask.

Then ask in **rounds** (numbered questions, each with your recommended answer, only what you can ask now):
- **The job**: what does the user get done with this, in one sentence? Check it against the essence in `BRIEF.md`; if it competes with the essence, say so.
- **Smallest form**: what is the least UI that does that job? Recommend it. Everything beyond it goes to `BACKLOG.md`.
- **Where it lives**: a new screen, a section on an existing screen, a sheet/modal from an existing action, or a change to navigation. Recommend based on `SCREENS.md` and the flow.
- **Entry and exit**: from where does the user reach it, and where do they land after?

Challenge new domain words against `GLOSSARY.md` ("w glosariuszu 'kategoria' znaczy X — tu chodzi o to samo?").

Done when you can state the addition's job, its smallest form, the screens it touches, and how the user gets in and out — and the designer agreed.

## Step 2 — Write the change doc

Copy `docs/minip/changes/_template.md` to the next number (`NNNN-add-<slug>.md`). Fill **Asked** and **Decided**, including what was parked. This doc is the brief for the build.

## Step 3 — Build

Follow `SETUP.md` (where screens live, lofi rules, ownership).

- **Touches 1–2 screens**: build it yourself.
- **Touches 3+ screens**: dispatch one builder subagent per screen, each with a fresh context. Brief by **pointers**, not pasted content:

  ```
  Build: <screen id> — <one-line change from the change doc>
  Read: docs/minip/SETUP.md, docs/minip/changes/NNNN-add-<slug>.md, <the screen file>, <one sibling screen for vocabulary>
  You own: <exact files you may write>
  Done when: <the screen does its part of the addition, links in/out work, lofi rules hold>
  Report: 3 lines — what changed, anything you couldn't do, anything that needs a shared-file change
  ```
  Run them in parallel when your harness allows; otherwise do them one by one yourself, re-reading only the pointed files.

After building (yours or subagents'), you alone update the shared files: frames in `frames.js` (new screens and states, with a `note`), and any shared pattern into `lofi.css`.

Done when the addition is reachable from its entry point on the canvas, does its job with realistic content, and returns the user where the change doc says.

## Step 4 — Update the index

- `SCREENS.md`: new rows / changed rows, and the Mermaid flow.
- `GLOSSARY.md`: any term resolved during Step 1.
- `BACKLOG.md`: tick the item if it came from there; add whatever you parked.
- Change doc: fill **Built** and **Next**.

## Step 5 — Hand off

Commit. Tell the designer which frames to look at, what you parked, and the natural next move: `minip-feedback` after they comment on the canvas, `minip-deepen` if the addition introduced new states (empty list, errors, long content), or `minip-ideate` if they're unsure about its form.
