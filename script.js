
/* =========================================
   JUNAR JEWELS — MAIN JAVASCRIPT
   Modern Editorial Luxury Experience
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  /* -----------------------------------------
     1. ELEMENTS
  ----------------------------------------- */

  const header = document.querySelector(".site-header");
  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");
  const searchButton = document.querySelector(".search-button");
  const heroImage = document.querySelector(".cinematic-image");
  const whatsappLinks = document.querySelectorAll(".whatsapp-link");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;


  /* -----------------------------------------
     2. STICKY HEADER
  ----------------------------------------- */

  function updateHeader() {
    if (!header) return;

    header.classList.toggle("scrolled", window.scrollY > 40);
  }

  updateHeader();

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });


  /* -----------------------------------------
     3. MOBILE NAVIGATION
  ----------------------------------------- */

  function closeMenu() {
    if (!menuToggle || !mainNav) return;

    menuToggle.classList.remove("active");
    mainNav.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  }

  if (menuToggle && mainNav) {
    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("active");

      menuToggle.classList.toggle("active", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));

      document.body.classList.toggle("menu-open", isOpen);
    });

    mainNav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    document.addEventListener("click", event => {
      if (
        mainNav.classList.contains("active") &&
        !mainNav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });
  }


  /* -----------------------------------------
     4. SMOOTH SCROLL
  ----------------------------------------- */

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start"
      });
    });
  });


  /* -----------------------------------------
     5. REVEAL ANIMATIONS
  ----------------------------------------- */

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }


  /* -----------------------------------------
     6. CINEMATIC HERO IMAGE
  ----------------------------------------- */

  if (heroImage && !reducedMotion) {
    let ticking = false;

    window.addEventListener(
      "scroll",
      () => {
        if (ticking) return;

        ticking = true;

        window.requestAnimationFrame(() => {
          const scrollPosition = window.scrollY;
          const hero = heroImage.closest(".hero");

          if (hero && scrollPosition < hero.offsetHeight) {
            const movement = Math.min(scrollPosition * 0.12, 55);

            heroImage.style.transform =
              `translate3d(0, ${movement}px, 0) scale(1.04)`;
          }

          ticking = false;
        });
      },
      { passive: true }
    );
  }


  /* -----------------------------------------
     7. PRODUCT SEARCH
  ----------------------------------------- */

  if (searchButton) {
    searchButton.addEventListener("click", () => {
      const searchTerm = window.prompt(
        "Search JUNAR JEWELS products:"
      );

      if (!searchTerm || !searchTerm.trim()) return;

      const query = searchTerm.trim().toLowerCase();

      const productCards = document.querySelectorAll(
        ".product-card, .collection-card"
      );

      let matchCount = 0;

      productCards.forEach(card => {
        const searchableText = card.textContent.toLowerCase();

        card.classList.remove("search-highlight");

        if (searchableText.includes(query)) {
          card.classList.add("search-highlight");
          matchCount++;

          if (matchCount === 1) {
            card.scrollIntoView({
              behavior: reducedMotion ? "auto" : "smooth",
              block: "center"
            });
          }
        }
      });

      if (matchCount === 0) {
        window.alert(
          `No products found for "${searchTerm}". Please try another name.`
        );
      } else {
        window.setTimeout(() => {
          document.querySelectorAll(".search-highlight").forEach(card => {
            card.classList.remove("search-highlight");
          });
        }, 3500);
      }
    });
  }


  /* -----------------------------------------
     8. WHATSAPP ENQUIRY
  ----------------------------------------- */

  // Replace this placeholder with JUNAR JEWELS'
  // official WhatsApp number, including country code.
  // Example format for India: 91XXXXXXXXXX

  const WHATSAPP_NUMBER = "91XXXXXXXXXX";

  document.querySelectorAll(".product-card").forEach(card => {
    const enquiryLink = card.querySelector(
      'a[href*="wa.me"], .whatsapp-link'
    );

    if (!enquiryLink) return;

    enquiryLink.addEventListener("click", event => {
      if (WHATSAPP_NUMBER.includes("X")) {
        event.preventDefault();

        window.alert(
          "WhatsApp enquiries are being set up. Please contact JUNAR JEWELS directly for now."
        );
      }
    });
  });

  whatsappLinks.forEach(link => {
    link.addEventListener("click", event => {
      if (WHATSAPP_NUMBER.includes("X")) {
        event.preventDefault();

        window.alert(
          "JUNAR JEWELS WhatsApp contact will be available soon."
        );
      }
    });
  });


  /* -----------------------------------------
     9. IMAGE ERROR HANDLING
  ----------------------------------------- */

  document.querySelectorAll("img").forEach(image => {
    image.addEventListener("error", () => {
      image.classList.add("image-missing");

      image.style.opacity = "0.25";

      console.warn(
        "JUNAR JEWELS: Image could not load:",
        image.getAttribute("src")
      );
    });
  });


  /* -----------------------------------------
     10. FOOTER YEAR
  ----------------------------------------- */

  const yearElement = document.querySelector(".copyright");

  if (yearElement) {
    yearElement.textContent =
      `© ${new Date().getFullYear()} JUNAR JEWELS. All rights reserved.`;
  }


  /* -----------------------------------------
     11. ACCESSIBILITY
  ----------------------------------------- */

  document.querySelectorAll("img").forEach(image => {
    if (!image.hasAttribute("loading")) {
      image.loading = "lazy";
    }
  });

  // Keep the main hero image immediately available.
  const mainHeroImage = document.querySelector(".hero-image img");

  if (mainHeroImage) {
    mainHeroImage.loading = "eager";
    mainHeroImage.fetchPriority = "high";
  }


  /* -----------------------------------------
     12. INITIALIZATION
  ----------------------------------------- */

  console.log(
    "%c JUNAR JEWELS ",
    "background:#111;color:#d8bd83;padding:10px;font-size:16px;font-weight:bold;"
  );

  console.log("Modern Editorial Luxury Experience initialized.");

});
