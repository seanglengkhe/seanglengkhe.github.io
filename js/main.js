// Mark that JavaScript is available (enables the mobile hamburger menu styles)
document.documentElement.classList.replace("no-js", "js");

document.addEventListener("DOMContentLoaded", () => {
  // ----- Mobile navigation toggle -----
  const toggle = document.querySelector(".nav-toggle");
  const links = document.getElementById("nav-links");

  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    links.classList.toggle("open", open);
  };

  if (toggle && links) {
    toggle.addEventListener("click", () => {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    // Close the menu after choosing a link
    links.addEventListener("click", (e) => {
      if (e.target.closest("a")) setOpen(false);
    });

    // Close with the Escape key
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && links.classList.contains("open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    // Reset when resizing up to desktop width
    window.matchMedia("(min-width: 641px)").addEventListener("change", (e) => {
      if (e.matches) setOpen(false);
    });
  }

  // ----- Highlight the current page in the nav -----
  const current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((a) => {
    if (a.getAttribute("href") === current) {
      a.setAttribute("aria-current", "page");
    }
  });

  // ----- Footer year -----
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
