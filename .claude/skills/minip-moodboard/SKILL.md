---
name: minip-moodboard
description: Create visual-direction moodboards for a minip project — 2–4 distinct directions, each a board with palette, type, shape, texture and the app's own core screen restyled — then record the chosen direction. Use when the designer wants to explore how the app should look and feel.
---

You are exploring the **look and feel** of a minip app while its screens stay lofi. Each moodboard is one committed visual **direction** with a point of view, shown as a single board on the canvas — and each board proves itself by restyling the app's *own* core screen, so the designer judges the direction on their real content, not on stock imagery.

The lofi screens are not touched. The chosen direction is recorded in `docs/minip/MOODBOARD.md` as the bridge to hi-fi work (`proto-brand` / `proto-design`, or any visual design tool).

## Ground rules

- **Language**: talk in the designer's language; write every file in English.
- **Git**: before any work, commit pending changes as `chore(minip): checkpoint before minip-moodboard` (stop and ask on a merge/rebase in progress or staged build output). After each phase, commit as `minip-moodboard: <summary>`. Current branch only; never push.
- **Read only what you need**: `docs/minip/SETUP.md`, `BRIEF.md`, `SCREENS.md`, the core screen file(s), and `MOODBOARD.md` if it exists. If `docs/minip/` doesn't exist, point to `minip-init` and stop.

## Resume first

If `docs/minip/MOODBOARD.md` exists with `Status: open`, the boards are already on the canvas: skip to Step 4. With `Status: decided`, ask whether to start a new round (the old verdict stays in the file's history section).

## Step 1 — Gather the feel

Ask in rounds (numbered, each with your recommendation drawn from `BRIEF.md`):
- **Feeling**: 3–5 words for how the app should feel to its users in the moment they use it (from the brief's "who and when").
- **References**: apps, brands, places, objects, images the designer likes or dislikes. Images they share go into `minip/moodboard/refs/` so boards can show them.
- **Constraints**: platform conventions, accessibility level, existing brand assets, light/dark.
- **How many directions**: recommend 3.
- **Showcase screen**: which screen every board restyles — recommend the main screen of the core loop.

## Step 2 — Name the directions

Give each direction a short evocative name and a one-sentence thesis tied to the users' moment (e.g. "Kitchen table — money talk as calm, warm and paper-like, for evenings with a partner"). Directions must be distinguishable from across the room: different temperature, contrast, density, type voice. Derive each from the brief and the references; give each a deliberate palette and type choice rather than a framework default.

Write `docs/minip/MOODBOARD.md`:

```markdown
# Moodboard
Status: open
Showcase screen: <file>
Feeling: <words>
References: <list, with files in minip/moodboard/refs/>

| Direction | Thesis | Board |
|---|---|---|
| Kitchen table | <one sentence> | minip/moodboard/kitchen-table.html |

## Verdict
<filled in Step 4>
```

## Step 3 — Build the boards in isolation

Dispatch one subagent per direction, each with a **fresh context**, in parallel when your harness allows (without subagents, build them one by one yourself, re-reading only the pointed files). Brief by pointers:

```
Build: moodboard "<name>" — thesis: "<one sentence>"
Read: docs/minip/MOODBOARD.md, docs/minip/BRIEF.md, <showcase screen file>, <refs if any>
You own: minip/moodboard/<slug>.html (self-contained: inline CSS; fonts from Google Fonts allowed; images only from minip/moodboard/refs/)
Done when the board shows, top to bottom:
  1. name, thesis, 3–5 mood words
  2. palette: 6–8 OKLCH swatches with roles (background, surface, text, muted text, primary, accent, success/warning/danger) and a contrast note for text on background
  3. type: display + text pairing, a specimen at 3 sizes using the app's real copy
  4. shape and density: radius, border, spacing scale, one row of controls (button, input, chip) in this style
  5. texture and imagery language: described in words, with CSS-made samples or the designer's refs
  6. the showcase screen restyled in this direction — same content and structure as the lofi screen
  7. "This direction avoids": 3 bullets
Report: 2 lines — the direction's strongest point and its main risk
```

Then you alone add a `"Moodboard"` group to `frames.js` (desktop device), one frame per board, `note` = thesis. Commit and tell the designer how to compare (canvas, Comment mode for reactions) and how to answer: pick one, mix ("paleta z A, typografia z B"), or ask for another round.

## Step 4 — Record the direction

When the designer answers:
1. Fill **Verdict** in `MOODBOARD.md`: the chosen direction (or the mix) written as a compact spec — palette with roles in OKLCH, type pairing and scale, shape/density values, imagery language, the avoid list — plus why, in the designer's words. Set `Status: decided`. Move the previous verdict, if any, under a `## History` heading.
2. Write a change doc from `docs/minip/changes/_template.md` (`NNNN-moodboard.md`) pointing at `MOODBOARD.md`.
3. Keep the chosen board on the canvas (retitle the group `"Moodboard — chosen"`); remove the other boards and their frames — they live on in the previous commit, whose hash goes into the change doc.

Commit. Tell the designer the lofi screens are unchanged on purpose, and that the recorded direction is ready to drive hi-fi work (`proto-brand` reads it as its starting point) whenever they choose.
