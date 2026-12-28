(function () {
  if (typeof window.toggleMobileMenu === "function") {
    // Handled centrally by main.js
    return;
  }

  const body = document.body;
  const toggles = document.querySelectorAll("[data-menu-toggle], .menu-toggle");
  const closes = document.querySelectorAll("[data-menu-close], .ileri-menu-close");
  const panel = document.getElementById("site-menu") || document.querySelector(".ileri-menu-panel");

  if (!toggles.length || !panel) return;

  function setMenu(open) {
    body.classList.toggle("ileri-menu-open", open);
    panel.setAttribute("aria-hidden", String(!open));
    toggles.forEach((toggle) => {
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  toggles.forEach((toggle) => {
    if (!toggle.hasAttribute("onclick")) {
      toggle.addEventListener("click", () => {
        setMenu(!body.classList.contains("ileri-menu-open"));
      });
    }
  });

  closes.forEach((close) => {
    close.addEventListener("click", () => setMenu(false));
  });

  panel.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
  });
})();
