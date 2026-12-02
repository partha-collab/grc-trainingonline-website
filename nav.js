/* GRC Training Online: opens and closes the mobile menu (the ☰ button in the header). */
(function () {
  "use strict";
  var hdr = document.querySelector("header");
  var btn = document.querySelector(".menu-toggle");
  var nav = document.querySelector("nav.links");
  if (!hdr || !btn || !nav) return;
  if (!nav.id) nav.id = "site-nav";
  btn.setAttribute("aria-controls", nav.id);
  btn.setAttribute("aria-expanded", "false");
  function set(open) {
    hdr.classList.toggle("nav-open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "Close menu" : "Menu");
  }
  btn.addEventListener("click", function () { set(!hdr.classList.contains("nav-open")); });
  nav.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("a")) set(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") set(false); });
  document.addEventListener("click", function (e) { if (!hdr.contains(e.target)) set(false); });
  window.addEventListener("resize", function () { if (window.innerWidth > 980) set(false); });
})();
