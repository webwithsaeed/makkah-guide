console.log("✅ JavaScript is connected!");
console.log("Makkah Guide JS is active!");

// ========== 0. Homepage Welcome Alert ==========
if (
  window.location.pathname.endsWith("index.html") ||
  window.location.pathname === "/" ||
  window.location.pathname === "/Makkah-Guide/"
) {
  alert("Welcome to Makkah Guide!");
}

document.addEventListener("DOMContentLoaded", () => {
  // ========== 1. Highlight Active Link ==========
  const navLinks = document.querySelectorAll(".nav-link, .dropdown-item");
  const currentPage = window.location.pathname.split("/").pop();

  navLinks.forEach(link => {
    const href = link.getAttribute("href");
    if (href && href.endsWith(currentPage)) {
      link.classList.add("active", "fw-bold", "text-warning");
    }
  });

  // ========== 2. Auto Footer Year ==========
  const yearSpans = document.querySelectorAll("#currentYear, footer .year");
  const year = new Date().getFullYear();
  yearSpans.forEach(span => (span.textContent = year));

  // ========== 3. Scroll To Top Button ==========
  const scrollBtn = document.getElementById("scrollTopBtn");
  if (scrollBtn) {
    window.addEventListener("scroll", () => {
      scrollBtn.style.display = window.scrollY > 300 ? "block" : "none";
    });
    scrollBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ========== 4. Smooth Scroll ==========
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // ========== 5. Dark Mode ==========
  const toggleBtn = document.getElementById("darkModeToggle");
  if (toggleBtn) {
    // Apply saved mode
    if (localStorage.getItem("theme") === "dark") {
      enableDarkMode();
    }

    toggleBtn.addEventListener("click", () => {
      if (document.body.classList.contains("bg-dark")) {
        disableDarkMode();
      } else {
        enableDarkMode();
      }
    });
  }

  function enableDarkMode() {
    document.body.classList.add("bg-dark", "text-white", "dark-mode");
    document.querySelector("nav").classList.remove("navbar-light", "bg-white");
    document.querySelector("nav").classList.add("navbar-dark", "bg-dark");
    localStorage.setItem("theme", "dark");
  }

  function disableDarkMode() {
    document.body.classList.remove("bg-dark", "text-white", "dark-mode");
    document.querySelector("nav").classList.remove("navbar-dark", "bg-dark");
    document.querySelector("nav").classList.add("navbar-light", "bg-white");
    localStorage.setItem("theme", "light");
  }
});
