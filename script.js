
/* =====================================================
   JUNAR JEWELS
   MAIN JAVASCRIPT
   Modern Editorial Luxury Experience
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* =========================================
       1. ELEMENTS
    ========================================= */

    const header = document.querySelector(".site-header");
    const menuToggle = document.querySelector(".menu-toggle");
    const mainNav = document.querySelector(".main-nav");
    const searchButton = document.querySelector(".search-button");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* =========================================
       2. STICKY HEADER
    ========================================= */

    function updateHeader() {

        if (!header) return;

        header.classList.toggle(
            "scrolled",
            window.scrollY > 40
        );

    }

    updateHeader();

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });


    /* =========================================
       3. MOBILE NAVIGATION
    ========================================= */

    function closeMenu() {

        if (!menuToggle || !mainNav) return;

        menuToggle.classList.remove("active");
        mainNav.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        document.body.classList.remove("menu-open");

    }


    if (menuToggle && mainNav) {

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.addEventListener("click", () => {

            const isOpen = mainNav.classList.toggle("active");

            menuToggle.classList.toggle(
                "active",
                isOpen
            );

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            document.body.classList.toggle(
                "menu-open",
                isOpen
            );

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


    /* =========================================
       4. SMOOTH SCROLL
    ========================================= */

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


    /* =========================================
       5. SCROLL REVEAL ANIMATIONS
    ========================================= */

    const revealElements = document.querySelectorAll(".reveal");


    if (
        "IntersectionObserver" in window &&
        !reducedMotion
    ) {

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


    /* =========================================
       6. PINNED CINEMATIC SCROLL EXPERIENCE
    ========================================= */

    const story = document.querySelector(".scroll-story");

    const storyStage = document.querySelector(
        ".scroll-story-stage"
    );

    const storyImage = document.querySelector(
        ".scroll-story-image img"
    );

    const storyPanels = Array.from(
        document.querySelectorAll(".story-panel")
    );

    const storyProgress = document.querySelector(
        ".story-progress-fill"
    );

    const storyNumber = document.querySelector(
        ".story-progress-number"
    );


    if (
        story &&
        storyStage &&
        storyPanels.length > 0
    ) {

        if (reducedMotion) {

            // Keep all chapters accessible without scroll animation.
            story.style.height = "auto";

            storyStage.style.position = "relative";

            storyStage.style.height = "auto";

            storyStage.style.minHeight = "650px";

            storyPanels.forEach((panel, index) => {

                panel.classList.toggle(
                    "active",
                    index === 0
                );

                panel.setAttribute(
                    "aria-hidden",
                    String(index !== 0)
                );

            });

        } else {

            let storyTicking = false;

            let activeStep = -1;


            function updateStory() {

                const rect = story.getBoundingClientRect();

                const scrollDistance =
                    story.offsetHeight - storyStage.offsetHeight;


                const progress = scrollDistance > 0

                    ? Math.min(
                        1,
                        Math.max(
                            0,
                            -rect.top / scrollDistance
                        )
                    )

                    : 0;


                // CINEMATIC IMAGE ZOOM

                if (storyImage) {

                    const scale = 1.08 + progress * 0.16;

                    storyImage.style.setProperty(
                        "--story-scale",
                        scale.toFixed(3)
                    );

                }


                // SCROLL PROGRESS BAR

                if (storyProgress) {

                    storyProgress.style.width =
                        `${progress * 100}%`;

                }


                // THREE EDITORIAL CHAPTERS

                const step = Math.min(

                    storyPanels.length - 1,

                    Math.floor(
                        progress * storyPanels.length
                    )

                );


                if (step !== activeStep) {

                    activeStep = step;


                    storyPanels.forEach((panel, index) => {

                        const isActive =
                            index === activeStep;

                        panel.classList.toggle(
                            "active",
                            isActive
                        );

                        panel.setAttribute(
                            "aria-hidden",
                            String(!isActive)
                        );

                    });


                    if (storyNumber) {

                        storyNumber.textContent =
                            `0${activeStep + 1} / 0${storyPanels.length}`;

                    }

                }


                storyTicking = false;

            }


            function requestStoryUpdate() {

                if (storyTicking) return;

                storyTicking = true;

                window.requestAnimationFrame(
                    updateStory
                );

            }


            // INITIAL STATE

            storyPanels.forEach((panel, index) => {

                panel.setAttribute(
                    "aria-hidden",
                    String(index !== 0)
                );

            });


            updateStory();


            // UPDATE WHILE SCROLLING

            window.addEventListener(
                "scroll",
                requestStoryUpdate,
                { passive: true }
            );


            // UPDATE AFTER SCREEN RESIZE

            window.addEventListener(
                "resize",
                requestStoryUpdate
            );

        }

    }


    /* =========================================
       7. CINEMATIC HERO PARALLAX
    ========================================= */

    const heroImage = document.querySelector(
        ".cinematic-image"
    );


    if (heroImage && !reducedMotion) {

        let heroTicking = false;


        window.addEventListener("scroll", () => {

            if (heroTicking) return;

            heroTicking = true;


            window.requestAnimationFrame(() => {

                const hero = heroImage.closest(".hero");


                if (
                    hero &&
                    window.scrollY < hero.offsetHeight
                ) {

                    const movement = Math.min(
                        window.scrollY * 0.12,
                        55
                    );

                    heroImage.style.transform =
                        `translate3d(0, ${movement}px, 0) scale(1.04)`;

                }


                heroTicking = false;

            });

        }, {
            passive: true
        });

    }


    /* =========================================
       8. PRODUCT SEARCH
    ========================================= */

    if (searchButton) {

        searchButton.addEventListener("click", () => {

            const searchTerm = window.prompt(
                "Search JUNAR JEWELS products:"
            );


            if (
                !searchTerm ||
                !searchTerm.trim()
            ) return;


            const query = searchTerm.trim().toLowerCase();


            const productCards = document.querySelectorAll(

                ".product-card, .collection-card"

            );


            let matchCount = 0;


            productCards.forEach(card => {

                card.classList.remove(
                    "search-highlight"
                );


                if (
                    card.textContent
                        .toLowerCase()
                        .includes(query)
                ) {

                    card.classList.add(
                        "search-highlight"
                    );

                    matchCount++;


                    if (matchCount === 1) {

                        card.scrollIntoView({

                            behavior: reducedMotion
                                ? "auto"
                                : "smooth",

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

                    document.querySelectorAll(
                        ".search-highlight"
                    ).forEach(card => {

                        card.classList.remove(
                            "search-highlight"
                        );

                    });

                }, 3500);

            }

        });

    }


    /* =========================================
       9. JUNAR JEWELS WHATSAPP
    ========================================= */

    const WHATSAPP_NUMBER = "919180251759";


    const whatsappMessage = encodeURIComponent(

        "Hello JUNAR JEWELS, I would like to know more about your collection."

    );


    const whatsappURL =

        `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;


    document.querySelectorAll(".whatsapp-link").forEach(link => {

        link.href = whatsappURL;

        link.target = "_blank";

        link.rel = "noopener noreferrer";

    });


    /* =========================================
       10. JUNAR JEWELS INSTAGRAM
    ========================================= */

    const INSTAGRAM_URL =
        "https://www.instagram.com/junar_jewels/";


    document.querySelectorAll(".instagram-link").forEach(link => {

        link.href = INSTAGRAM_URL;

        link.target = "_blank";

        link.rel = "noopener noreferrer";

    });


    /* =========================================
       11. IMAGE ERROR HANDLING
    ========================================= */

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


    /* =========================================
       12. FOOTER YEAR
    ========================================= */

    const yearElement = document.querySelector("#year");


    if (yearElement) {

        yearElement.textContent =
            new Date().getFullYear();

    }


    /* =========================================
       13. IMAGE LOADING
    ========================================= */

    document.querySelectorAll("img").forEach(image => {

        if (
            !image.hasAttribute("loading") &&
            !image.closest(".hero-image")
        ) {

            image.loading = "lazy";

        }

    });


    // Keep the main hero image immediately available.

    const mainHeroImage = document.querySelector(
        ".hero-image img"
    );


    if (mainHeroImage) {

        mainHeroImage.loading = "eager";

        mainHeroImage.fetchPriority = "high";

    }


    /* =========================================
       14. INITIALIZATION
    ========================================= */

    console.log(

        "%c JUNAR JEWELS ",

        "background:#111;color:#d8bd83;padding:10px;font-size:16px;font-weight:bold;"

    );


    console.log(
        "Modern Editorial Luxury Experience initialized."
    );

    console.log(
        "Cinematic Scroll Experience initialized."
    );

    console.log(
        "WhatsApp and Instagram integrations initialized."
    );

});
