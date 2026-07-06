/*==================================================
            AGRISMART - MARKET.JS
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
        MARKET CARD ANIMATION
====================================================*/

const marketCards = document.querySelectorAll(".market-card");

marketCards.forEach((card, index) => {

    card.style.opacity = "0";

    card.style.transform = "translateY(40px)";

    setTimeout(() => {

        card.style.transition = "all .6s ease";

        card.style.opacity = "1";

        card.style.transform = "translateY(0)";

    }, index * 150);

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

    }, 500 + (index * 120));

});

/*==================================================
        MARKET TABLE HOVER
====================================================*/

const tableRows = document.querySelectorAll(".market-table tbody tr");

tableRows.forEach(row => {

    row.addEventListener("mouseenter", () => {

        row.style.transform = "scale(1.01)";

    });

    row.addEventListener("mouseleave", () => {

        row.style.transform = "scale(1)";

    });

});

/*==================================================
        PAGE INITIALIZATION
====================================================*/

document.addEventListener("DOMContentLoaded", () => {

    console.log("AgriSmart Market Information Loaded");

});