
// THE LEAF CAFE DEMO

console.log("The Leaf Cafe demo loaded successfully!");

// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

  menuToggle.addEventListener("click", function () {

    const isOpen = navMenu.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

  });

  // Close menu after clicking a navigation link

  navMenu.querySelectorAll("a").forEach(function (link) {

    link.addEventListener("click", function () {

      navMenu.classList.remove("active");

      menuToggle.setAttribute("aria-expanded", "false");

      menuToggle.textContent = "☰";

    });

  });

}

// DYNAMIC COPYRIGHT YEAR

const yearElement = document.getElementById("currentYear");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
