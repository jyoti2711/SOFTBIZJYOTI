/**about */
// static/js/script.js

document.addEventListener("DOMContentLoaded", function () {
  console.log("Script loaded successfully ✅");

  // ===== Highlight Active Menu =====
  const currentPath = window.location.pathname;
  document.querySelectorAll(".nav-link").forEach(link => {
      const linkPath = link.getAttribute("href");
      if (linkPath && currentPath === linkPath) {
          link.classList.add("active");
      }
  });

  // ===== Smooth Scroll for Internal Links =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener("click", function (e) {
          const targetId = this.getAttribute("href");
          const targetElement = document.querySelector(targetId);

          if (targetElement) {
              e.preventDefault();
              targetElement.scrollIntoView({
                  behavior: "smooth",
                  block: "start"
              });
          }
      });
  });

  // ===== Animate on Scroll =====
  const animateElements = document.querySelectorAll(".card, .img-fluid");
  const animateOnScroll = () => {
      const triggerBottom = window.innerHeight * 0.85;
      animateElements.forEach(el => {
          const boxTop = el.getBoundingClientRect().top;
          if (boxTop < triggerBottom) {
              el.classList.add("animate__animated", "animate__fadeInUp");
          }
      });
  };

  window.addEventListener("scroll", animateOnScroll);
  animateOnScroll(); // Trigger on load

  // ===== Bootstrap Dropdown Fallback =====
  const dropdownElements = document.querySelectorAll('.dropdown-toggle');
  dropdownElements.forEach(dd => {
      dd.addEventListener('click', function (e) {
          e.preventDefault();
          this.nextElementSibling.classList.toggle('show');
      });
  });
});

/** certifiction*/

// script.js

document.addEventListener("DOMContentLoaded", function () {
  // Highlight the current page in the navbar
  const currentPath = window.location.pathname;
  document.querySelectorAll(".nav-link").forEach(link => {
    if (link.getAttribute("href") === currentPath) {
      link.classList.add("active");
    }
  });

  // Add fade-in animation to certification cards
  const cards = document.querySelectorAll(".card");
  cards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    setTimeout(() => {
      card.style.transition = "all 0.6s ease-out";
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, 150 * index); // stagger effect
  });

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute("href")).scrollIntoView({
        behavior: "smooth"
      });
    });
  });

  // Alert if no certifications exist
  const certContainer = document.querySelector(".row.row-cols-1");
  if (certContainer && certContainer.children.length === 1) {
    const emptyMsg = certContainer.querySelector(".text-muted");
    if (emptyMsg) {
      console.log("No certifications available yet.");
    }
  }
});


/**contact */
// script.js

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contact-form");
  const alertBox = document.getElementById("form-alert");

  if (form) {
      form.addEventListener("submit", function (e) {
          e.preventDefault(); // Stop page reload

          // ✅ Simple form validation
          const name = document.getElementById("name").value.trim();
          const email = document.getElementById("email").value.trim();
          const message = document.getElementById("message").value.trim();

          if (!name || !email || !message) {
              alert("⚠ Please fill in all fields before sending.");
              return;
          }

          // ✅ Show success message
          alertBox.classList.remove("d-none");

          // ⏳ Hide after 3 seconds
          setTimeout(() => {
              alertBox.classList.add("d-none");
          }, 3000);

          // 🧹 Clear the form
          form.reset();
      });
  }
});

/**index */
// script.js

// ==========================
// Bootstrap Dropdown Hover Support
// ==========================
document.addEventListener("DOMContentLoaded", function () {
  const dropdowns = document.querySelectorAll(".nav-item.dropdown");

  dropdowns.forEach((dropdown) => {
    dropdown.addEventListener("mouseenter", function () {
      const menu = this.querySelector(".dropdown-menu");
      if (menu) {
        menu.classList.add("show");
      }
    });

    dropdown.addEventListener("mouseleave", function () {
      const menu = this.querySelector(".dropdown-menu");
      if (menu) {
        menu.classList.remove("show");
      }
    });
  });

  // ==========================
  // Welcome Message in Console
  // ==========================
  console.log("✅ Welcome to SOFTBIZJYOTI! Your smart software partner 🚀");

  // ==========================
  // Example: Category Button Alert
  // ==========================
  const categoryButtons = document.querySelectorAll(".dropdown-toggle");
  categoryButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      console.log(`📂 You clicked category: ${this.textContent.trim()}`);
    });
  });
});


/**portfolio */

// ==========================
// script.js for Jyoti's Portfolio
// ==========================
document.addEventListener("DOMContentLoaded", function () {
  console.log("✅ Welcome to SOFTBIZJYOTI — Smart software, real impact!");

  // ==========================
  // 1️⃣ Dropdown Hover for Desktop
  // ==========================
  const dropdowns = document.querySelectorAll(".nav-item.dropdown");

  dropdowns.forEach((dropdown) => {
    dropdown.addEventListener("mouseenter", function () {
      if (window.innerWidth > 768) { // Desktop only
        const menu = this.querySelector(".dropdown-menu");
        menu.classList.add("show");
      }
    });

    
  document.querySelectorAll('.nav-item.dropdown').forEach(function (dropdown) {
    dropdown.addEventListener('mouseenter', function () {
      dropdown.querySelector('.dropdown-menu').classList.add('show');
    });
    dropdown.addEventListener('mouseleave', function () {
      dropdown.querySelector('.dropdown-menu').classList.remove('show');
    });
  });



    dropdown.addEventListener("mouseleave", function () {
      if (window.innerWidth > 768) { // Desktop only
        const menu = this.querySelector(".dropdown-menu");
        menu.classList.remove("show");
      }
    });
  });

  // ==========================
  // 2️⃣ Log when Resume Button Clicked
  // ==========================
  const resumeBtn = document.querySelector("a.btn.btn-dark");
  if (resumeBtn) {
    resumeBtn.addEventListener("click", function () {
      console.log("📄 Resume download button clicked!");
    });
  }

  // ==========================
  // 3️⃣ Smooth Scroll to Footer on Contact Click
  // ==========================
  const contactLink = document.querySelector("a.nav-link[href$='contact/']");
  if (contactLink) {
    contactLink.addEventListener("click", function (e) {
      // If footer exists, scroll instead of navigating immediately
      const footer = document.querySelector("footer");
      if (footer) {
        e.preventDefault();
        footer.scrollIntoView({ behavior: "smooth" });
        console.log("📬 Smoothly scrolled to footer (Contact section).");
      }
    });
  }
});


/**price*/

// static/js/script.js

document.addEventListener("DOMContentLoaded", function () {
  // Smooth scroll to anchors
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener("click", function (e) {
          e.preventDefault();
          const target = document.querySelector(this.getAttribute("href"));
          if (target) {
              window.scrollTo({
                  top: target.offsetTop - 70,
                  behavior: "smooth"
              });
          }
      });
  });

  // Highlight active nav link based on current path
  const currentPath = window.location.pathname;
  document.querySelectorAll(".nav-link").forEach(link => {
      if (link.getAttribute("href") === currentPath) {
          link.classList.add("active");
      }
  });
});


/**project*/

// script.js

// Animate project cards on scroll
document.addEventListener("DOMContentLoaded", () => {
  const projectCards = document.querySelectorAll(".project-card");

  const revealOnScroll = () => {
      projectCards.forEach(card => {
          const cardTop = card.getBoundingClientRect().top;
          const windowHeight = window.innerHeight;

          if (cardTop < windowHeight - 100) {
              card.classList.add("visible");
          }
      });
  };

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll(); // run on load
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute("href")).scrollIntoView({
          behavior: "smooth"
      });
  });
});

// Highlight active menu item
document.addEventListener("DOMContentLoaded", () => {
  const currentPath = window.location.pathname;
  document.querySelectorAll("nav a").forEach(link => {
      if (link.href.includes(currentPath)) {
          link.classList.add("active");
      }
  });
});


/**service*/

// script.js

document.addEventListener("DOMContentLoaded", function () {
  console.log("✅ JS Loaded: script.js");

  // Highlight active navigation link based on current URL
  const currentPath = window.location.pathname;
  document.querySelectorAll("nav .nav-link").forEach(link => {
    if (link.getAttribute("href") === currentPath) {
      link.classList.add("active");
    }
  });

  // Smooth scroll for internal links (like #projects)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        window.scrollTo({
          top: targetElement.offsetTop - 80, // adjust for header height
          behavior: "smooth"
        });
      }
    });
  });

  // Add hover effect on service cards
  document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("mouseenter", () => {
      card.classList.add("shadow-lg");
    });
    card.addEventListener("mouseleave", () => {
      card.classList.remove("shadow-lg");
    });
  });

  // Footer year auto-update
  const yearSpan = document.querySelector(".current-year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
});


/**skills*/

// static/js/script.js

document.addEventListener("DOMContentLoaded", function () {
  console.log("SOFTBIZJYOTI Skills Page Loaded 🚀");

  // 1️⃣ Animate skills on scroll
  const skillCards = document.querySelectorAll("#skills .col-md-4, #skills .col-lg-2");
  const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
          if (entry.isIntersecting) {
              entry.target.classList.add("fade-in-up");
          }
      });
  }, { threshold: 0.2 });

  skillCards.forEach(card => {
      card.classList.add("hidden");
      observer.observe(card);
  });

  // 2️⃣ Add hover sound effect (optional)
  const hoverSound = new Audio("https://cdn.pixabay.com/download/audio/2021/08/04/audio_c1d10a8c3c.mp3?filename=hover-1042.mp3");
  skillCards.forEach(card => {
      card.addEventListener("mouseenter", () => {
          hoverSound.currentTime = 0; // reset
          hoverSound.play().catch(() => {});
      });
  });

  // 3️⃣ Back to Top Button
  const backToTopBtn = document.createElement("button");
  backToTopBtn.innerHTML = "⬆";
  backToTopBtn.className = "back-to-top";
  document.body.appendChild(backToTopBtn);

  backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", () => {
      if (window.scrollY > 300) {
          backToTopBtn.classList.add("show");
      } else {
          backToTopBtn.classList.remove("show");
      }
  });
});




