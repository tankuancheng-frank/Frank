// Light theme is the default. The visitor's choice is remembered in the browser.
(function () {
  var root = document.documentElement;

  function saved() {
    try { return localStorage.getItem("theme"); } catch (e) { return null; }
  }
  function save(value) {
    try { localStorage.setItem("theme", value); } catch (e) { /* ignore */ }
  }

  root.setAttribute("data-theme", saved() === "dark" ? "dark" : "light");

  document.addEventListener("DOMContentLoaded", function () {
    var button = document.getElementById("theme-toggle");
    if (!button) return;

    function refresh() {
      var isDark = root.getAttribute("data-theme") === "dark";
      button.textContent = isDark ? "Switch to light theme" : "Switch to dark theme";
      button.setAttribute("aria-pressed", String(isDark));
    }

    button.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      save(next);
      refresh();
    });

    refresh();
  });
})();
