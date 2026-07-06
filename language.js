/*==================================================
            AGRISMART - LANGUAGE.JS
        Developer : Krish Patel
        Version   : 1.0
====================================================*/

"use strict";

/*==================================================
                CONFIGURATION
====================================================*/

const DEFAULT_LANGUAGE = "en";

const LANGUAGE_STORAGE_KEY = "agrismart-language";

/*==================================================
                DOM ELEMENTS
====================================================*/

const languageButtons = document.querySelectorAll(".language-btn");

/*==================================================
                LOAD LANGUAGE FILE
====================================================*/

async function loadLanguage(language) {

    try {

        const response = await fetch(`${language}.json`);

        if (!response.ok) {

            throw new Error("Language file not found.");

        }

        const translations = await response.json();

        applyTranslations(translations);

        updateLanguageButtons(language);

        localStorage.setItem(
            LANGUAGE_STORAGE_KEY,
            language
        );

        document.documentElement.lang = language;

    }

    catch (error) {

        console.error(
            "Language Error:",
            error
        );

    }

}

/*==================================================
            APPLY TRANSLATIONS
====================================================*/

function applyTranslations(translations) {

    document
        .querySelectorAll("[data-lang]")
        .forEach(element => {

            const key =
                element.dataset.lang;

            if (!translations[key]) return;

            if (
                element.tagName === "INPUT" ||
                element.tagName === "TEXTAREA"
            ) {

                element.placeholder =
                    translations[key];

            }

            else if (
                element.tagName === "TITLE"
            ) {

                document.title =
                    translations[key];

            }

            else {

                element.textContent =
                    translations[key];

            }

        });

}

/*==================================================
        UPDATE ACTIVE BUTTON
====================================================*/

function updateLanguageButtons(language) {

    languageButtons.forEach(button => {

        button.classList.remove("active");

        if (
            button.dataset.language ===
            language
        ) {

            button.classList.add("active");

        }

    });

}

/*==================================================
            BUTTON EVENTS
====================================================*/

languageButtons.forEach(button => {

    button.addEventListener("click", () => {

        const language =
            button.dataset.language;

        loadLanguage(language);

    });

});

/*==================================================
        LOAD SAVED LANGUAGE
====================================================*/

document.addEventListener(

    "DOMContentLoaded",

    () => {

        const savedLanguage =
            localStorage.getItem(
                LANGUAGE_STORAGE_KEY
            ) || DEFAULT_LANGUAGE;

        loadLanguage(savedLanguage);

    }

);