/* Temvorn - site.js
   One small behaviour, no libraries, nothing stored on the visitor's device:
   the menu button on narrow screens. Without script the links simply show. */
(function () {
  "use strict";
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav");
  if (!toggle || !nav) { return; }
  function closeNav() {
    nav.removeAttribute("data-open");
    toggle.setAttribute("aria-expanded", "false");
  }
  toggle.addEventListener("click", function () {
    if (nav.hasAttribute("data-open")) { closeNav(); return; }
    nav.setAttribute("data-open", "");
    toggle.setAttribute("aria-expanded", "true");
  });
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) { closeNav(); }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.hasAttribute("data-open")) { closeNav(); toggle.focus(); }
  });
})();
