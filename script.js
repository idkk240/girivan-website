/* ============================================================
   GIRIVAN — script.js
   Handles:
     1. Sticky nav shadow on scroll
     2. Mobile hamburger menu toggle
     3. Smooth close on nav link click (mobile)
     4. Scroll-reveal animation (IntersectionObserver)
     5. Contact form validation & success state
     6. Footer year auto-update
     7. Active nav link highlight on scroll
   ============================================================ */

(function () {
  "use strict";

  /* ─── DOM REFERENCES ─────────────────────────────────────── */
  const navHeader   = document.getElementById("nav-header");
  const hamburger   = document.getElementById("hamburger");
  const mobileMenu  = document.getElementById("mobile-menu");
  const mobileLinks = document.querySelectorAll(".mobile-link");
  const navLinks    = document.querySelectorAll(".nav-link");
  const contactForm = document.getElementById("contact-form");
  const formSuccess = document.getElementById("form-success");
  const submitBtn   = document.getElementById("submit-btn");
  const yearEl      = document.getElementById("year");

  /* ─── 1. STICKY NAV SHADOW ───────────────────────────────── */
  function handleNavScroll() {
    if (window.scrollY > 20) {
      navHeader.classList.add("scrolled");
    } else {
      navHeader.classList.remove("scrolled");
    }
  }
  window.addEventListener("scroll", handleNavScroll, { passive: true });

  /* ─── 2. HAMBURGER TOGGLE ────────────────────────────────── */
  hamburger.addEventListener("click", function () {
    const isOpen = hamburger.classList.toggle("open");
    mobileMenu.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", isOpen);
    mobileMenu.setAttribute("aria-hidden", !isOpen);
  });

  /* ─── 3. CLOSE MOBILE MENU ON LINK CLICK ─────────────────── */
  mobileLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      hamburger.classList.remove("open");
      mobileMenu.classList.remove("open");
      hamburger.setAttribute("aria-expanded", false);
      mobileMenu.setAttribute("aria-hidden", true);
    });
  });

  /* ─── 4. SCROLL-REVEAL ANIMATION ─────────────────────────── */
  // Add .reveal class to all section children that should animate in
  const revealTargets = document.querySelectorAll(
    ".hero-content, .hero-visual, " +
    ".trust-item, " +
    ".about-visual, .about-text, " +
    ".section-header, " +
    ".product-card, " +
    ".why-card, " +
    ".contact-info, .contact-form-wrap, " +
    ".footer-brand, .footer-links, .footer-copy"
  );

  revealTargets.forEach(function (el) {
    el.classList.add("reveal");
  });

  // Stagger siblings within grid/flex parents
  const staggerParents = document.querySelectorAll(
    ".products-grid, .why-grid, .trust-container"
  );
  staggerParents.forEach(function (parent) {
    const children = parent.querySelectorAll(".reveal");
    children.forEach(function (child, i) {
      child.style.transitionDelay = (i * 0.1) + "s";
    });
  });

  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target); // fire once
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealTargets.forEach(function (el) {
    revealObserver.observe(el);
  });

  /* ─── 5. ACTIVE NAV LINK ON SCROLL ──────────────────────── */
  const sections = document.querySelectorAll("section[id]");

  function updateActiveNav() {
    let current = "";
    sections.forEach(function (section) {
      const top = section.offsetTop - 100;
      if (window.scrollY >= top) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("active");
      }
    });
  }
  window.addEventListener("scroll", updateActiveNav, { passive: true });

  /* ─── 6. FORM VALIDATION ─────────────────────────────────── */
  function getField(id)  { return document.getElementById(id); }
  function getError(id)  { return document.getElementById(id + "-error"); }

  function showError(fieldId, message) {
    const field = getField(fieldId);
    const error = getError(fieldId);
    field.classList.add("error");
    error.textContent = message;
  }

  function clearError(fieldId) {
    const field = getField(fieldId);
    const error = getError(fieldId);
    field.classList.remove("error");
    error.textContent = "";
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validateForm() {
    let valid = true;

    const name    = getField("name").value.trim();
    const email   = getField("email").value.trim();
    const message = getField("message").value.trim();

    // Name
    if (!name) {
      showError("name", "Please enter your name.");
      valid = false;
    } else if (name.length < 2) {
      showError("name", "Name must be at least 2 characters.");
      valid = false;
    } else {
      clearError("name");
    }

    // Email
    if (!email) {
      showError("email", "Please enter your email address.");
      valid = false;
    } else if (!isValidEmail(email)) {
      showError("email", "Please enter a valid email address.");
      valid = false;
    } else {
      clearError("email");
    }

    // Message
    if (!message) {
      showError("message", "Please enter a message.");
      valid = false;
    } else if (message.length < 10) {
      showError("message", "Message must be at least 10 characters.");
      valid = false;
    } else {
      clearError("message");
    }

    return valid;
  }

  // Clear individual errors as user types
  ["name", "email", "message"].forEach(function (id) {
    getField(id).addEventListener("input", function () {
      clearError(id);
    });
  });

  // Form submit
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      if (!validateForm()) return;

      // Simulate sending (replace with real API call if needed)
      submitBtn.textContent = "Sending…";
      submitBtn.disabled = true;

      setTimeout(function () {
        contactForm.reset();
        submitBtn.style.display = "none";
        formSuccess.classList.add("visible");

        // Reset after 6 seconds so they can send again
        setTimeout(function () {
          formSuccess.classList.remove("visible");
          submitBtn.textContent = "Send Message";
          submitBtn.disabled = false;
          submitBtn.style.display = "";
        }, 6000);
      }, 1200);
    });
  }

  /* ─── 7. FOOTER YEAR ─────────────────────────────────────── */
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ─── INIT ───────────────────────────────────────────────── */
  handleNavScroll();
  updateActiveNav();

})();
