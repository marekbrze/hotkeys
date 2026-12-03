// minip lofi helper — lets one screen file show several states and variants.
//   screens/budget.html                → default state, variant A
//   screens/budget.html?state=empty    → only [data-state~="empty"] blocks (plus unmarked ones)
//   screens/budget.html?variant=B      → only [data-variant~="B"] blocks (plus unmarked ones)
// Unmarked elements always show. "default" and "A" are the fallbacks.
(function () {
  var params = new URLSearchParams(location.search);
  var picks = { state: params.get("state") || "default", variant: params.get("variant") || "A" };
  function apply() {
    Object.keys(picks).forEach(function (key) {
      document.querySelectorAll("[data-" + key + "]").forEach(function (el) {
        el.hidden = el.getAttribute("data-" + key).split(/\s+/).indexOf(picks[key]) === -1;
      });
    });
    document.documentElement.dataset.state = picks.state;
    document.documentElement.dataset.variant = picks.variant;
  }
  // Tiny interactivity without a framework: <button data-go="detail.html">, <button data-toggle="#sheet">
  document.addEventListener("click", function (e) {
    var go = e.target.closest("[data-go]");
    if (go) { location.href = go.getAttribute("data-go"); return; }
    var t = e.target.closest("[data-toggle]");
    if (t) { var el = document.querySelector(t.getAttribute("data-toggle")); if (el) el.hidden = !el.hidden; }
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply); else apply();
})();
