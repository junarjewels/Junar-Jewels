
/* =========================================
   JUNAR JEWELS — WEBSITE JAVASCRIPT
   Cinematic homepage | Mobile navigation
   Scroll reveals | Video playback
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* -------------------------------------
     1. CURRENT YEAR IN FOOTER
  ------------------------------------- */

  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }


  /* -------------------------------------
     2. MOBILE NAVIGATION
  ------------------------------------- */

  const menuButton = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");

  if (menuButton && mainNav) {

    const closeMenu = () => {
      mainNav.classList.remove("active");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation menu");

      const icon = menuButton.querySelector("span");

      if (icon) {
        icon.textContent = "☰";
      }
    };

    menuButton.addEventListener("click", () => {

      const isOpen = mainNav.classList.toggle("active");

      menuButton.setAttribute("aria-expanded", String(isOpen));

      menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );

      const icon = menuButton.querySelector("span");

      if (icon) {
        icon.textContent = isOpen ? "✕" : "☰";
      }

    });


    // Close menu after selecting a navigation link

    mainNav.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", closeMenu);

    });


    // Close menu when clicking outside it

    document.addEventListener("click", event => {

      if (
        mainNav.classList.contains("active") &&
        !mainNav.contains(event.target) &&
        !menuButton.contains(event.target)
      ) {
        closeMenu();
      }

    });


    // Close menu using Escape key

    document.addEventListener("keydown", event => {

      if (event.key === "Escape") {
        closeMenu();
      }

    });

  }


  /* -------------------------------------
     3. SMOOTH SCROLLING
  ------------------------------------- */

  document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") {
        return;
      }

      const target = document.querySelector(targetId);

      if (!target) {
        return;
      }

      event.preventDefault();

      target.scrollIntoView({
        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches ? "auto" : "smooth",
        block: "start"
      });

    });

  });


  /* -------------------------------------
     4. SCROLL REVEAL ANIMATIONS
  ------------------------------------- */

  const revealElements = document.querySelectorAll(".reveal");

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion) {

    revealElements.forEach(element => {
      element.classList.add("visible");
    });

  } else if ("IntersectionObserver" in window) {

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
        rootMargin: "0px 0px -35px 0px"
      }
    );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });

  } else {

    // Fallback for older browsers

    revealElements.forEach(element => {
      element.classList.add("visible");
    });

  }


  /* -------------------------------------
     5. HERO VIDEO PLAYBACK
  ------------------------------------- */

  const heroVideo = document.querySelector(
    ".hero-video-background"
  );

  if (heroVideo) {

    heroVideo.muted = true;
    heroVideo.playsInline = true;

    const attemptVideoPlayback = () => {

      if (document.hidden || prefersReducedMotion) {
        return;
      }

      const playPromise = heroVideo.play();

      if (playPromise !== undefined) {

        playPromise.catch(() => {

          // Some browsers may block autoplay.
          // The browser's native video controls are
          // intentionally not forced onto the design.

        });

      }

    };


    // Try playback once the page is ready

    if (heroVideo.readyState >= 2) {

      attemptVideoPlayback();

    } else {

      heroVideo.addEventListener(
        "canplay",
        attemptVideoPlayback,
        { once: true }
      );

    }


    // Retry when the visitor returns to the page

    document.addEventListener("visibilitychange", () => {

      if (!document.hidden) {
        attemptVideoPlayback();
      } else {
        heroVideo.pause();
      }

    });

  }


  /* -------------------------------------
     6. IMAGE ERROR HANDLING
  ------------------------------------- */

  document.querySelectorAll("img").forEach(image => {

    image.addEventListener("error", () => {

      image.classList.add("image-error");

      console.warn(
        "JUNAR image could not load:",
        image.getAttribute("src")
      );

    });

  });


  /* -------------------------------------
     7. HEADER SCROLL EFFECT
  ------------------------------------- */

  const header = document.querySelector(".site-header");

  if (header) {

    const updateHeader = () => {

      header.classList.toggle(
        "scrolled",
        window.scrollY > 30
      );

    };

    updateHeader();

    window.addEventListener(
      "scroll",
      updateHeader,
      { passive: true }
    );

  }


  /* -------------------------------------
     8. PREVENT EMPTY PRODUCT LINKS
  ------------------------------------- */

  document.querySelectorAll(".product-card").forEach(card => {

    const enquiryLink = card.querySelector(".whatsapp-link");

    if (enquiryLink) {

      enquiryLink.setAttribute("target", "_blank");
      enquiryLink.setAttribute("rel", "noopener");

    }

  });


  /* -------------------------------------
     9. CONSOLE MESSAGE
  ------------------------------------- */

  console.log(
    "%c JUNAR JEWELS ",
    "background:#111;color:#c6a66b;padding:8px 14px;font-size:14px;font-weight:bold;"
  );

  console.log(
    "The art of silver. Designed to be remembered."
  );

});
