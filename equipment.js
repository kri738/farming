/*==================================================
            AGRISMART - EQUIPMENT.JS
        Developer : Krish Patel
        Version : 1.0
====================================================*/

"use strict";

/*==================================================
                FAQ ACCORDION
====================================================*/

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {

        faqItems.forEach(faq => {

            if (faq !== item) {

                faq.classList.remove("active");

            }

        });

        item.classList.toggle("active");

    });

});

/*==================================================
        EQUIPMENT CARD ANIMATION
====================================================*/

const equipmentCards = document.querySelectorAll(".equipment-card");

equipmentCards.forEach((card, index) => {

    card.style.opacity = "0";

    card.style.transform = "translateY(40px)";

    setTimeout(() => {

        card.style.transition = "all .6s ease";

        card.style.opacity = "1";

        card.style.transform = "translateY(0)";

    }, index * 120);

});

/*==================================================
        GUIDE CARD ANIMATION
====================================================*/

const guideCards = document.querySelectorAll(".guide-card");

guideCards.forEach((card, index) => {

    card.style.opacity = "0";

    card.style.transform = "translateY(30px)";

    setTimeout(() => {

        card.style.transition = "all .6s ease";

        card.style.opacity = "1";

        card.style.transform = "translateY(0)";

    }, 400 + (index * 100));

});

/*==================================================
        IMAGE HOVER EFFECT
====================================================*/

equipmentCards.forEach(card => {

    const image = card.querySelector("img");

    card.addEventListener("mouseenter", () => {

        image.style.transform = "scale(1.08)";

    });

    card.addEventListener("mouseleave", () => {

        image.style.transform = "scale(1)";

    });

});

/*==================================================
        SMOOTH SCROLL FOR HERO BUTTONS
====================================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (!target) return;

        e.preventDefault();

        target.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    });

});

/*==================================================
        PAGE INITIALIZATION
====================================================*/

document.addEventListener("DOMContentLoaded", () => {

    console.log("AgriSmart Equipment Page Loaded");

});