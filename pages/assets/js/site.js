(function () {
  var toggleButton = document.querySelector("[data-nav-toggle]");
  var navMenu = document.querySelector("[data-nav-menu]");

  if (!toggleButton || !navMenu) {
    return;
  }

  function setMenuOpen(isOpen) {
    navMenu.classList.toggle("is-open", isOpen);
    toggleButton.setAttribute("aria-expanded", String(isOpen));
    toggleButton.setAttribute("aria-label", isOpen ? "收合導覽選單" : "展開導覽選單");
  }

  toggleButton.addEventListener("click", function () {
    var expanded = toggleButton.getAttribute("aria-expanded") === "true";
    setMenuOpen(!expanded);
  });

  navMenu.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      setMenuOpen(false);
    }
  });

  document.addEventListener("click", function (event) {
    if (!navMenu.classList.contains("is-open")) {
      return;
    }
    if (!navMenu.contains(event.target) && !toggleButton.contains(event.target)) {
      setMenuOpen(false);
    }
  });
})();
