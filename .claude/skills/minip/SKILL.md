---
name: minip
description: minip map and status — where the lofi project stands and which minip skill to reach for next.
disable-model-invocation: true
---

Show the designer where their minip project stands and what to do next. Talk in their language. Read only `docs/minip/` (and `frames.js` for frame counts); change nothing.

If `docs/minip/` doesn't exist: explain minip in three lines (lofi-first, essence first, grow by small steps on a canvas) and suggest `minip-init`.

Otherwise report:
1. **Essence** — the sentence from `BRIEF.md`.
2. **On the canvas** — screens, states and open groups (from `SCREENS.md` / `frames.js`), and how to open it (from `SETUP.md`).
3. **Open threads** — any `docs/minip/ideas/*.md` or `MOODBOARD.md` with `Status: open`, and the `Next` line of the latest change doc.
4. **Backlog** — the top 3 items.
5. **Next move** — one recommendation with its reason, from the map below.

## The map

| The designer wants to… | Skill |
|---|---|
| start from an idea | `minip-init` — interview to the essence, 1–3 lofi screens on a canvas |
| react to what's on the canvas | `minip-feedback` — paste "Copy for Claude" comments or write notes |
| make the app do something new | `minip-add` — one function at a time, smallest form first |
| fill out states, implied screens, component variants | `minip-deepen` — diagnose, pick, build |
| see options for one element | `minip-ideate` — 3–5 structural variants side by side, fold the winner |
| explore look and feel | `minip-moodboard` — directions with the app's own screen restyled |
| go hi-fi | `proto-brand` → `proto-design` (reads `docs/minip/MOODBOARD.md`) |

Typical rhythm: `init` → (`feedback` ↔ `add`) a few times → `deepen` → `ideate` where unsure → `moodboard` when the structure has settled.
