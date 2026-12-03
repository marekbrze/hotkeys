# `docs/minip/SETUP.md` format

`SETUP.md` is the project's single source of truth for **how a screen gets built here**. Every minip skill and every builder subagent reads it before touching a screen, so it must answer, without any other file: where screens live, how to view them, how to register a frame, and what lofi means in this project. Write it for the medium chosen in Step 2; delete the other medium's section.

```markdown
# minip setup

## Medium
<canvas | app>: <one line: why — e.g. "no codebase yet, plain HTML on a canvas" / "existing Next.js app, screens are real routes">

## Where things live
- Screens: <path pattern, e.g. `minip/screens/<screen-id>.html` | `src/app/(minip)/<screen-id>/page.tsx`>
- Shared lofi styles: <`minip/lofi.css` | the project's neutral component set, e.g. `src/components/ui/*` unstyled>
- Canvas manifest: <`minip/frames.js`> (frames = what the canvas shows)
- Ideation scratch: <`minip/ideas/<element>/<variant>.html` | `?variant=` on the host route>
- Moodboards: <`minip/moodboard/<direction>.html`>

## How to view
- <"Open `minip/canvas.html` in a browser (double-click works)." | "`pnpm dev`, then http://localhost:3000/minip-canvas" >
- Feedback: Comment mode on the canvas → "Copy for Claude" → paste into the chat.

## Building a screen
- Start from <`minip/screens/_template.html` | the nearest existing page>.
- States live in one screen: <`data-state="empty"` blocks, viewed with `?state=empty` | a `state` search param read by the page>.
- Variants live in one screen: <`data-variant="B"` blocks, `?variant=B` | `?variant=` switch>.
- Navigation between screens: <relative links / `data-go="other.html"` | the router's Link>.
- Register every new screen, state or variant as a frame in <`minip/frames.js`> (orchestrator only).

## Lofi rules
- Structure, hierarchy and real content only. Greyscale from the tokens in <lofi.css>; one font; flat 1px borders.
- Media and charts are labelled placeholders (`.ph`: "Chart: spending by week"), never drawn art.
- Plausible English content: real-looking names, amounts, dates. Every screen shows the data a real user would see on a normal day.
- One job per screen, one primary action per screen.
- Reach for the kit's classes first. A new shared pattern goes into <lofi.css> only when two screens need it, and only the orchestrator edits shared files.
- <project-specific additions the designer asked for, e.g. "Polish users, but UI copy in English"; "desktop-first">

## Ownership
- Shared files (<frames.js, lofi.css, lofi.js>, everything in `docs/minip/` except your own change doc) are written by the orchestrating agent only.
- A builder subagent writes only the screen files its brief names.
```

For **app medium**, map each line onto the project instead of inventing parallel structure: screens are routes in the project's existing routing convention (grouped so they are obviously minip work, e.g. a `(minip)` route group or a `minip/` folder), styling is the project's components with theming switched off or neutral, and the canvas is optional — if the designer wants one, copy `canvas.html` + `frames.js` into the project's static/public folder and point frame `src`s at the dev-server routes.
