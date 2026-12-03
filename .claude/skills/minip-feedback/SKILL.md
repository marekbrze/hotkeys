---
name: minip-feedback
description: Apply the designer's feedback to existing minip lofi screens — canvas comments pasted from "Copy for Claude" or free-form notes. Use when the designer reacts to what's on the canvas and wants it changed.
---

You are iterating on a minip lofi app from the designer's feedback: the same loop as commenting on a design canvas. Feedback arrives as a pasted **Canvas feedback** list (numbered pins with screen, position and text) or as free-form notes in chat. You turn it into changes, apply them, and leave a record.

Feedback changes what exists. A request for a new capability is `minip-add`'s job; when an item is really an addition, say so and park it in `BACKLOG.md` (or offer to run `minip-add` right after).

## Ground rules

- **Language**: talk in the designer's language; write every file in English. Quote the designer's feedback in the change doc translated to English.
- **Git**: before any work, commit pending changes as `chore(minip): checkpoint before minip-feedback` (stop and ask on a merge/rebase in progress or staged build output). After, commit as `minip-feedback: <summary>`. Current branch only; never push.
- **Read only what you need**: `docs/minip/SETUP.md`, `SCREENS.md`, `BRIEF.md`, and the screen files the feedback points at. If `docs/minip/` doesn't exist, point to `minip-init` and stop.

## Step 1 — Triage every item

For each feedback item, resolve **where** (screen file, and the element at the pin's position — open the screen and find what sits at that % of the frame) and **what kind**:

- **Change**: clear, local, do it.
- **Unclear**: two readings are plausible → put it in this round's questions with your recommended reading.
- **Conflict**: contradicts the essence, another item, or an earlier decision in `docs/minip/changes/` → name the conflict and recommend.
- **Addition**: a new capability → `BACKLOG.md` or `minip-add`.
- **Spreads**: the same fix belongs on other screens too (e.g. "list rows too dense" → every list) → recommend applying it across, through `lofi.css` when it's a shared pattern.

Show the triage as a short numbered table (item → screen → kind → planned change). Ask only the Unclear/Conflict/Spreads questions, in one round, each with a recommendation. Proceed with the clear ones without waiting for approval of the table unless the designer asked to review first.

Done when every item has a planned change, a parked destination, or an answered question.

## Step 2 — Change doc

Copy `docs/minip/changes/_template.md` to the next number (`NNNN-feedback-<slug>.md`). **Asked**: the feedback verbatim (translated). **Decided**: one bullet per item with what you'll do and why.

## Step 3 — Apply

Follow `SETUP.md`. Feedback on 1–3 screens: apply it yourself. Feedback spread over many screens: one builder subagent per screen with a fresh context, briefed by pointers (SETUP.md, the change doc, the screen file, the item numbers it owns, the files it may write, a 3-line report). Shared files (`lofi.css`, `frames.js`, docs) are yours alone.

Keep it lofi: feedback about colour, font or polish is a moodboard/visual-direction question — note it for `minip-moodboard` instead of styling the wireframes.

Done when every planned change is visible on the canvas at the place the pin pointed to.

## Step 4 — Close the loop

- Change doc: **Built** (file → change per item) and **Next**.
- `SCREENS.md` / `GLOSSARY.md` / `BACKLOG.md`: update only what changed.
- Remind the designer to **Clear** the old pins on the canvas (they live in their browser, not in the repo).

Commit, then report per item number: done / parked / needs their call. Invite the next round of comments.
