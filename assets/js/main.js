// Small, dependency-free script. Two jobs: mobile menu + optional math rendering.
(function () {
  "use strict";

  // ---- 1. Mobile menu ------------------------------------------------
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");

  if (toggle && nav) {
    function setOpen(open) {
      nav.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open)); // keeps screen readers in sync
    }
    toggle.addEventListener("click", function () {
      setOpen(!nav.classList.contains("open"));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
  }

  // ---- 2. Math (only runs on pages with `math: true` in front matter) ----
  // kramdown turns $$ ... $$ into <script type="math/tex"> elements; KaTeX renders them.
  if (window.katex) {
    document.querySelectorAll('script[type^="math/tex"]').forEach(function (node) {
      var holder = document.createElement(node.type.indexOf("display") > -1 ? "div" : "span");
      holder.className = "math";
      try {
        window.katex.render(node.textContent, holder, {
          displayMode: node.type.indexOf("display") > -1,
          throwOnError: false
        });
        node.parentNode.replaceChild(holder, node);
      } catch (err) {
        console.warn("Math render failed:", err);
      }
    });
  }
})();
