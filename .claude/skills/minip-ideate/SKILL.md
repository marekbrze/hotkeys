---
name: minip-ideate
description: Generate radically different lofi variants of one element of a minip project (a navbar, a dashboard header, a list row, a whole screen), side by side on the canvas, then fold the chosen one in. Use when the designer wants options for a specific element.
---

You are running an ideation round in a minip lofi app: several **structurally different** takes on one element, each shown *inside its real screen* so it's judged in context, laid out side by side on the canvas. The designer picks one, or mixes ("nagłówek z B, lista z C"), and you fold the answer into the app.

Variants disagree about **structure**: layout, information hierarchy, primary affordance, navigation model. Variants that differ only in spacing, copy or styling are tweaks, not ideation — that's `minip-feedback`.

## Ground rules

- **Language**: talk in the designer's language; write every file in English.
- **Git**: before any work, commit pending changes as `chore(minip): checkpoint before minip-ideate` (stop and ask on a merge/rebase in progress or staged build output). After each phase, commit as `minip-ideate: <summary>`. Current branch only; never push.
- **Read only what you need**: `docs/minip/SETUP.md`, `BRIEF.md`, `SCREENS.md`, and the host screen(s). If `docs/minip/` doesn't exist, point to `minip-init` and stop.

## Resume first

If `docs/minip/ideas/<element>.md` exists with `Status: open`, the variants are already on the canvas: skip to Step 4.

## Step 1 — Frame the question

Ask in one round (numbered, each with your recommendation):
- **Element and host**: what exactly, and on which screen(s) does it live? For a shared element (navigation), pick the one host screen that judges it best.
- **The question**: what must the element do well? (e.g. "switch between 4 sections one-handed, show unread count")
- **Fixed**: what every variant keeps (content, the rest of the screen).
- **How many**: recommend 3; cap at 5. Ask whether the designer already has a direction in mind for one of them.

## Step 2 — Assign directions

Before anyone builds, give each variant a one-line structural **direction** so they diverge by design, not by luck. E.g. for a finance app's navigation: A — bottom tab bar, 4 sections; B — single scrolling home with section anchors, no global nav; C — top segmented control + floating primary action. If two directions would produce similar layouts, replace one.

Write `docs/minip/ideas/<element>.md`:

```markdown
# Ideate — <element>
Status: open
Host: <screen file>
Question: <what the element must do well>
Fixed: <what all variants keep>

| Variant | Direction | File |
|---|---|---|
| A | <one line> | minip/ideas/<element>/A.html |

## Verdict
<filled in Step 4>
```

## Step 3 — Build the variants in isolation

Dispatch one subagent per variant, each with a **fresh context** and in parallel when your harness allows — isolation is the point: a builder that can't see the other variants can't drift toward them. Brief by pointers:

```
Build: variant <X> of <element> — direction: "<one line>"
Read: docs/minip/SETUP.md, docs/minip/ideas/<element>.md, <host screen file>
You own: <canvas: minip/ideas/<element>/<X>.html — a copy of the host screen with the element rebuilt | app: one variant component file>
Done when: the host screen works with your element in place, the direction is unmistakable at a glance, lofi rules hold, the rest of the screen is unchanged
Report: 2 lines — the variant's name in 2–4 words, and its main trade-off
```

Without subagents, build them yourself one at a time, re-reading only the pointed files before each.

Then you alone wire them up:
- **Canvas**: a `frames.js` group `"Ideate — <element>"` with the current version first (title "Current") and one frame per variant, its `note` = name + trade-off.
- **App**: one switch on the host route reading `?variant=`, plus a small fixed prototype-only switcher (← label →, arrow keys cycle, hidden in production builds).

Commit, then tell the designer where to look and how to answer: pick one, mix parts, or ask for another round with new directions.

## Step 4 — Fold the answer

When the designer answers:
1. Record the **Verdict** in the idea doc: the pick (or the mix), and why in their words. Set `Status: decided` and note the hash of the commit that still contains all variants — that commit is the archive of the losers.
2. Write a change doc from `docs/minip/changes/_template.md` (`NNNN-ideate-<element>.md`) pointing at the idea doc.
3. Apply the winner to the real screen(s). For a shared element, apply it to every screen that has it (one builder subagent per screen if there are more than three, briefed by pointers to the idea doc, the winning variant file and the target screen).
4. Remove the variant files and the canvas group (or the `?variant=` switch); they live on in the recorded commit.
5. Update `SCREENS.md` if structure changed. Commit and report what changed where.

Done when the winner is in every screen that carries the element, the canvas shows no leftover variants, and the idea doc says `decided`.
