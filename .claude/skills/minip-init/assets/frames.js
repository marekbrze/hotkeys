// minip canvas manifest — the single list of frames shown on canvas.html.
// Only the orchestrating agent edits this file (subagents report, they don't write here).
// A .js file (not .json) so canvas.html works when opened straight from disk.
window.MINIP = {
  title: "Untitled app",
  device: "mobile", // default frame size: "mobile" (390×844) | "desktop" (1280×800) | "tablet" (834×1112)
  groups: [
    {
      name: "Core",
      frames: [
        // { id: "home", title: "Home", src: "screens/home.html", note: "The one job: see this month at a glance" },
        // { id: "home-empty", title: "Home — empty", src: "screens/home.html?state=empty" },
        // { id: "settings", title: "Settings", src: "screens/settings.html", device: "desktop" },
      ],
    },
  ],
};
