function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");

  const button = document.querySelector(".nav button");

  if (document.body.classList.contains("dark-mode")) {
    button.textContent = "☀️";
  } else {
    button.textContent = "🌙";
  }
}
// Case Study Mobile Navigation

const caseMenuToggle = document.querySelector(
  ".case-nav .menu-toggle"
);

const caseMenu = document.getElementById("case-menu");

if (caseMenuToggle && caseMenu) {

  caseMenuToggle.addEventListener("click", function () {

    const isOpen = caseMenu.classList.toggle("active");

    caseMenuToggle.setAttribute("aria-expanded", isOpen);

    caseMenuToggle.textContent = isOpen
      ? "Close ✕"
      : "Menu ☰";

  });

}
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}