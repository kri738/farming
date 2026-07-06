/*==================================================
            AGRISMART - MAIN.JS
        Developer : Krish Patel
        Version   : 1.0
====================================================*/

"use strict";

/*==================================================
                DOM ELEMENTS
====================================================*/

const header = document.querySelector(".header");

const menuToggle = document.getElementById("menuToggle");

const navMenu = document.querySelector(".nav-menu");

const navLinks = document.querySelectorAll(".nav-link");

const themeToggle = document.getElementById("themeToggle");

const body = document.body;

/*==================================================
                MOBILE MENU
====================================================*/

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {

        navMenu.classList.toggle("active");

        const icon = menuToggle.querySelector("i");

        if (navMenu.classList.contains("active")) {

            icon.classList.remove("bx-menu");
            icon.classList.add("bx-x");

            body.style.overflow = "hidden";

        } else {

            icon.classList.remove("bx-x");
            icon.classList.add("bx-menu");

            body.style.overflow = "";

        }

    });

}

/*==================================================
            CLOSE MENU ON LINK CLICK
====================================================*/

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        if (navMenu.classList.contains("active")) {

            navMenu.classList.remove("active");

            body.style.overflow = "";

            const icon = menuToggle.querySelector("i");

            icon.classList.remove("bx-x");
            icon.classList.add("bx-menu");

        }

    });

});

/*==================================================
            CLOSE MENU WHEN CLICK OUTSIDE
====================================================*/

document.addEventListener("click", (event) => {

    if (
        navMenu &&
        menuToggle &&
        navMenu.classList.contains("active") &&
        !navMenu.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {

        navMenu.classList.remove("active");

        body.style.overflow = "";

        const icon = menuToggle.querySelector("i");

        icon.classList.remove("bx-x");
        icon.classList.add("bx-menu");

    }

});

/*==================================================
                STICKY HEADER
====================================================*/

function updateHeader() {

    if (window.scrollY > 60) {

        header.classList.add("sticky");

    } else {

        header.classList.remove("sticky");

    }

}

window.addEventListener("scroll", updateHeader);

/*==================================================
                THEME TOGGLE
====================================================*/

const THEME_KEY = "agrismart-theme";

function updateThemeIcon() {

    const icon = themeToggle.querySelector("i");

    if (body.classList.contains("dark")) {

        icon.classList.remove("bx-moon");
        icon.classList.add("bx-sun");

    } else {

        icon.classList.remove("bx-sun");
        icon.classList.add("bx-moon");

    }

}

function applyTheme(theme) {

    if (theme === "dark") {

        body.classList.add("dark");

    } else {

        body.classList.remove("dark");

    }

    updateThemeIcon();

}

const savedTheme = localStorage.getItem(THEME_KEY);

if (savedTheme) {

    applyTheme(savedTheme);

} else {

    applyTheme("light");

}

themeToggle.addEventListener("click", () => {

    body.classList.toggle("dark");

    const currentTheme = body.classList.contains("dark")
        ? "dark"
        : "light";

    localStorage.setItem(THEME_KEY, currentTheme);

    updateThemeIcon();

});

/*==================================================
                INITIALIZE
====================================================*/

updateHeader();
updateThemeIcon();

/*==================================================
            BACK TO TOP BUTTON
====================================================*/

const backToTop = document.getElementById("backToTop");

function toggleBackToTop() {

    if (!backToTop) return;

    if (window.scrollY > 400) {

        backToTop.style.opacity = "1";
        backToTop.style.visibility = "visible";
        backToTop.style.pointerEvents = "auto";
        backToTop.style.transform = "translateY(0)";

    } else {

        backToTop.style.opacity = "0";
        backToTop.style.visibility = "hidden";
        backToTop.style.pointerEvents = "none";
        backToTop.style.transform = "translateY(20px)";

    }

}

window.addEventListener("scroll", toggleBackToTop);

if (backToTop) {

    backToTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

/*==================================================
            SMOOTH SCROLLING
====================================================*/

const smoothLinks = document.querySelectorAll('a[href^="#"]');

smoothLinks.forEach(link => {

    link.addEventListener("click", function (e) {

        const targetId = this.getAttribute("href");

        if (targetId === "#") return;

        const target = document.querySelector(targetId);

        if (!target) return;

        e.preventDefault();

        const headerHeight = header.offsetHeight;

        const targetPosition =
            target.offsetTop - headerHeight;

        window.scrollTo({

            top: targetPosition,

            behavior: "smooth"

        });

    });

});

/*==================================================
            ACTIVE NAVIGATION
====================================================*/

const sections = document.querySelectorAll("section");

function activeNavigation() {

    const scrollY = window.scrollY;

    sections.forEach(section => {

        const sectionHeight = section.offsetHeight;

        const sectionTop =
            section.offsetTop - 150;

        const sectionId = section.getAttribute("id");

        if (!sectionId) return;

        if (
            scrollY >= sectionTop &&
            scrollY < sectionTop + sectionHeight
        ) {

            navLinks.forEach(link => {

                link.classList.remove("active");

                if (
                    link.getAttribute("href") ===
                    "#" + sectionId
                ) {

                    link.classList.add("active");

                }

            });

        }

    });

}

window.addEventListener(
    "scroll",
    activeNavigation
);

/*==================================================
            HEADER SCROLL EFFECT
====================================================*/

let lastScroll = 0;

window.addEventListener("scroll", () => {

    const currentScroll = window.scrollY;

    if (currentScroll <= 0) {

        header.style.transform =
            "translateY(0)";

        return;

    }

    if (
        currentScroll > lastScroll &&
        currentScroll > 120
    ) {

        header.style.transform =
            "translateY(-100%)";

    } else {

        header.style.transform =
            "translateY(0)";

    }

    lastScroll = currentScroll;

});

/*==================================================
            ESC KEY CLOSE MENU
====================================================*/

document.addEventListener(
    "keydown",
    (event) => {

        if (event.key === "Escape") {

            if (
                navMenu.classList.contains(
                    "active"
                )
            ) {

                navMenu.classList.remove(
                    "active"
                );

                body.style.overflow = "";

                const icon =
                    menuToggle.querySelector("i");

                icon.classList.remove("bx-x");

                icon.classList.add("bx-menu");

            }

        }

    }
);

/*==================================================
            WINDOW RESIZE
====================================================*/

window.addEventListener(
    "resize",
    () => {

        if (
            window.innerWidth > 992 &&
            navMenu.classList.contains(
                "active"
            )
        ) {

            navMenu.classList.remove(
                "active"
            );

            body.style.overflow = "";

            const icon =
                menuToggle.querySelector("i");

            icon.classList.remove("bx-x");

            icon.classList.add("bx-menu");

        }

    }
);

/*==================================================
            INITIALIZE
====================================================*/

toggleBackToTop();

activeNavigation();

/*==================================================
        ACTIVE PAGE HIGHLIGHT
====================================================*/

function setActiveNavigation() {

    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    navLinks.forEach(link => {

        link.classList.remove("active");

        const href = link.getAttribute("href");

        if (href === currentPage) {

            link.classList.add("active");

        }

    });

}

setActiveNavigation();

/*==================================================
        SCROLL REVEAL ANIMATION
====================================================*/

const revealElements = document.querySelectorAll(

    ".explore-card, \
     .why-card, \
     .stat-box, \
     .cta-content, \
     .section-header"

);

const revealObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("fade-up");

                revealObserver.unobserve(entry.target);

            }

        });

    },

    {

        threshold: 0.15

    }

);

revealElements.forEach(element => {

    revealObserver.observe(element);

});

/*==================================================
        BUTTON RIPPLE EFFECT
====================================================*/

const buttons = document.querySelectorAll(

    ".primary-btn, .secondary-btn"

);

buttons.forEach(button => {

    button.addEventListener("click", function (e) {

        const ripple = document.createElement("span");

        const rect = this.getBoundingClientRect();

        const size = Math.max(rect.width, rect.height);

        ripple.style.width = size + "px";

        ripple.style.height = size + "px";

        ripple.style.left =
            (e.clientX - rect.left - size / 2) + "px";

        ripple.style.top =
            (e.clientY - rect.top - size / 2) + "px";

        ripple.classList.add("ripple");

        this.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        }, 600);

    });

});

/*==================================================
        PAGE LOADED
====================================================*/

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});

/*==================================================
        PERFORMANCE
====================================================*/

window.addEventListener(

    "scroll",

    () => {

        window.requestAnimationFrame(() => {

            updateHeader();

            toggleBackToTop();

        });

    },

    { passive: true }

);

/*==================================================
        INITIALIZATION
====================================================*/

document.addEventListener("DOMContentLoaded", () => {

    updateHeader();

    toggleBackToTop();

    setActiveNavigation();

    updateThemeIcon();

});