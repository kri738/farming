/*==================================================
            AGRISMART - CONTACT.JS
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
            CONTACT FORM
====================================================*/

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !subject || !message) {

            formMessage.style.color = "#d32f2f";
            formMessage.textContent = "Please fill in all fields.";

            return;

        }

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            formMessage.style.color = "#d32f2f";
            formMessage.textContent = "Please enter a valid email address.";

            return;

        }

        formMessage.style.color = "#2E7D32";
        formMessage.textContent =
            "Thank you! Your message has been sent successfully.";

        contactForm.reset();

        setTimeout(() => {

            formMessage.textContent = "";

        }, 5000);

    });

}

/*==================================================
            CONTACT CARD ANIMATION
====================================================*/

const contactCards = document.querySelectorAll(".contact-card");

contactCards.forEach((card, index) => {

    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";

    setTimeout(() => {

        card.style.transition = "all .6s ease";

        card.style.opacity = "1";
        card.style.transform = "translateY(0)";

    }, index * 120);

});

/*==================================================
            SOCIAL ICON ANIMATION
====================================================*/

const socialIcons = document.querySelectorAll(".social-icons a");

socialIcons.forEach((icon, index) => {

    icon.style.opacity = "0";
    icon.style.transform = "scale(.5)";

    setTimeout(() => {

        icon.style.transition = "all .5s ease";

        icon.style.opacity = "1";
        icon.style.transform = "scale(1)";

    }, 700 + (index * 100));

});

/*==================================================
            SMOOTH SCROLL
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

    console.log("AgriSmart Contact Page Loaded");

});