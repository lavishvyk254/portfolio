document.addEventListener("DOMContentLoaded", function () {

  /* ----- Shared menu + footer (edit once, shows on every page) ----- */
  const pages = [
    ["index.html", "Home"],
    ["about.html", "About Me"],
    ["education.html", "Education"],
    ["skills.html", "Skills"],
    ["projects.html", "Projects"],
    ["experience.html", "Experience"],
    ["certifications.html", "Certifications"],
    ["courses.html", "Course Units"],
    ["contact.html", "Contact"]
  ];
  const currentPage = document.body.dataset.page;

  const header = document.getElementById("site-header");
  if (header) {
    header.innerHTML =
      "<nav><ul>" +
      pages.map(function (p) {
        const active = p[0] === currentPage ? ' class="active-link"' : "";
        return '<li><a href="' + p[0] + '"' + active + ">" + p[1] + "</a></li>";
      }).join("") +
      "</ul></nav>";
  }

  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML = "<p>&copy; 2026 Natalia Wairimu Kinuthia. All rights reserved.</p>";
  }

  /* ----- Welcome message (home page only) ----- */
  const welcomeBtn = document.getElementById("welcomeBtn");
  const welcomeMessage = document.getElementById("welcomeMessage");
  if (welcomeBtn && welcomeMessage) {
    welcomeBtn.addEventListener("click", function () {
      welcomeMessage.textContent = "Welcome to My Personal Profile Website. Thank you for visiting!";
    });
  }

  /* ----- Contact form (contact page only) ----- */
  const contactForm = document.querySelector("form");
  const formFeedback = document.getElementById("formFeedback");
  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const name = document.getElementById("fullName").value.trim();
      formFeedback.textContent = "Thank you, " + name + "! Your message has been received.";
      contactForm.reset();
    });
  }

  /* ----- Back to top button (every page) ----- */
  const backToTopBtn = document.createElement("button");
  backToTopBtn.id = "backToTop";
  backToTopBtn.title = "Back to top";
  backToTopBtn.innerHTML = "&uarr;";
  document.body.appendChild(backToTopBtn);

  window.addEventListener("scroll", function () {
    backToTopBtn.style.display = window.scrollY > 300 ? "block" : "none";
  });
  backToTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

});