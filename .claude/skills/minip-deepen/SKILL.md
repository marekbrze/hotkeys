---
name: minip-deepen
description: Deepen a minip lofi project — find the states, implied screens and component variants the happy path skips, let the designer pick, then build them. Use when the core screens work and the designer wants them filled out.
---

You are deepening a minip lofi app. The happy path exists; your job is to find what a real user would hit next — the **missing states** (empty, error, long content…), the **implied screens** (every tap must lead somewhere), and the **component variants** (the same element in its different shapes) — and to build the ones the designer chooses. Diagnose first, build second, and let the designer choose in between.

## Ground rules

- **Language**: talk in the designer's language; write every file in English.
- **Git**: before any work, commit pending changes as `chore(minip): checkpoint before minip-deepen` (stop and ask on a merge/rebase in progress or staged build output). After, commit as `minip-deepen: <summary>`. Current branch only; never push.
- **Read only what you need**: `docs/minip/SETUP.md`, `BRIEF.md`, `SCREENS.md`, `GLOSSARY.md`, and the screens in scope. If `docs/minip/` doesn't exist, point to `minip-init` and stop.

## Step 1 — Scope

Ask one question with a recommendation: the whole app, one flow, or one screen? Recommend the screen or flow added most recently (latest change doc) if the app has more than ~5 screens; otherwise the whole app.

## Step 2 — Scan

Run the lenses below over every screen in scope. With more than 4 screens, dispatch one scanner subagent per screen (fresh context; brief: read `SETUP.md`, `BRIEF.md`, the screen file, this list of lenses; report findings as one line each: lens · what's missing · suggested behavior). Otherwise scan yourself.

**Lenses** — for each, ask "what does the user see when…":
- **Data extremes**: nothing yet (first run), one item, very many, very long names/text, zero/negative/huge numbers.
- **Async**: loading, a save in flight, a failure, offline.
- **Input**: required field empty, invalid value, double submit, unsaved changes when leaving.
- **Outcomes**: success feedback, failure with a way to retry, destructive action needing confirm or undo.
- **Dead ends**: every link, button and row — where does it go? A target that doesn't exist yet is an **implied screen** (detail, edit, settings, confirmation).
- **Returning user**: what changed since last time, what needs their attention.
- **Roles** (only if `GLOSSARY.md` has more than one kind of user): what each one can't do.
- **Component variants**: elements that appear in more than one shape (a row with/without attachment, paid/unpaid, a card per type). List the shapes the content implies.

Done when every screen in scope has been run through every lens — a lens with no findings is recorded as "nothing missing", not skipped.

## Step 3 — Let the designer choose

Present findings as a menu in three groups — **Implied screens**, **States**, **Component variants** — numbered across groups, each one line with your suggested behavior. Mark the ones you recommend building now (✅): what a first-time or everyday user hits within the core loop. The rest are optional.

Ask once: "Buduję ✅? Dopisz/wykreśl numery." Unpicked findings go to `BACKLOG.md` as one line each.

## Step 4 — Change doc

Copy `docs/minip/changes/_template.md` to the next number (`NNNN-deepen-<slug>.md`). **Asked**: the scope. **Decided**: the picked items with their behavior, and what went to the backlog.

## Step 5 — Build

Follow `SETUP.md`. Split the work by file so no two builders touch the same file:
- **States** for a screen → one builder per existing screen, adding each state in that screen file (e.g. `data-state="empty"` blocks).
- **Implied screens** → one builder per new screen file.
- **Component variants** → one builder for a components sheet (`minip/screens/_components.html` or the app-medium equivalent): each component, its variants side by side with a one-line label of when each shape occurs.

With more than two builders, dispatch each as a subagent with a fresh context, in parallel when your harness allows, briefed by pointers:

```
Build: <file> — items <numbers> from docs/minip/changes/NNNN-deepen-<slug>.md
Read: docs/minip/SETUP.md, the change doc, <the screen file or its nearest sibling>
You own: <exact file(s)>
Done when: each item is visible via its state/variant URL, with realistic content, lofi rules hold
Report: 3 lines — built, skipped and why, shared-file needs
```

Then you alone register frames in `frames.js`: one canvas group per screen for its states (`"Home — states"`), new screens in the group of the flow they belong to, and a `"Components"` group for the sheet (desktop device).

Done when every picked item has a frame on the canvas and every implied screen you built is reachable from the element that implied it.

## Step 6 — Close

Update `SCREENS.md` (states/variants column, new rows, flow), the change doc's **Built** and **Next**, and `BACKLOG.md`. Commit. Tell the designer which canvas groups to look at and invite feedback (`minip-feedback`).
