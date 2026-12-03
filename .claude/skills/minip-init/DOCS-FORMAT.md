# `docs/minip/` formats

The docs are the project's memory: a fresh agent reading them (plus `SETUP.md`) can continue the work with no chat history. Each meaning lives in exactly one file; other files point at it instead of restating it.

| File | Holds | Never holds |
|---|---|---|
| `BRIEF.md` | the idea, the **essence**, users, core loop | screen details, feature lists |
| `GLOSSARY.md` | domain terms and how they relate | UI or implementation details |
| `SCREENS.md` | the **index** of screens: one line each + pointers | decisions (those live in change docs) |
| `BACKLOG.md` | ideas parked to protect the essence | anything already built |
| `changes/NNNN-<slug>.md` | one per change: what was asked, decided, built | anything another change doc already says |
| `SETUP.md` | how a screen is built here | see `SETUP-FORMAT.md` |

## BRIEF.md

```markdown
# <App name or "Untitled">

## Essence
<One sentence: the one job the app does for the user. Everything on the first screens serves this sentence.>

## For whom
<Who, in what situation, what they do today instead. 2–4 bullets.>

## Core loop
<The 3–5 steps a user repeats. This is what the first screens show.>
1. ...

## Core screens
<The 1–3 screens built by minip-init and why each is essential. Pointers into SCREENS.md.>

## Open questions
<Unresolved things the designer wants to decide later.>
```

## GLOSSARY.md

Bold the term; express relationships inside definitions so the model of the domain reads as prose.

```markdown
# Glossary

| Term (as the designer said it) | Code name | Definition |
|---|---|---|
| wydatek | **Expense** | A single outgoing payment. Belongs to one **Category**; counts against that category's **Budget** for its month. |
```

## SCREENS.md

```markdown
# Screens

| Screen | Job | Reached from | States / variants | File |
|---|---|---|---|---|
| `home` | See this month at a glance | app start | default, empty | `minip/screens/home.html` |

## Flow
<Mermaid flowchart of screens and the actions that move between them. Keep it to what exists.>
```

## BACKLOG.md

```markdown
# Backlog

Ideas parked so the screens stay essential. `minip-add` takes from here.

- [ ] <idea> — <why it came up, one line> (from: <change doc or "init">)
```

## changes/_template.md

Write this template into the project as `docs/minip/changes/_template.md`; every minip skill copies it for its change doc. Number change docs sequentially (`0001-init.md`, `0002-add-budgets.md`, …).

```markdown
# NNNN — <short title>

- **Skill**: <minip-add | minip-feedback | minip-deepen | minip-ideate | minip-moodboard | minip-init>
- **Date**: <YYYY-MM-DD>
- **Commit before**: <hash of the checkpoint commit — the rollback point>

## Asked
<What the designer wanted, in their intent, translated to English. Quote canvas feedback verbatim.>

## Decided
<Each decision with its reason, one bullet each. Include what was explicitly NOT done and parked to BACKLOG.md.>

## Built
| File | Change |
|---|---|
| `minip/screens/home.html` | added `empty` state |

## Next
<What this change opens up: the obvious follow-up, if any.>
```
