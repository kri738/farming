/*==================================================
            AGRISMART - CROPS.JS
            Developer : Krish Patel
            Version : 2.0
====================================================*/

"use strict";

/*==================================================
                GLOBAL VARIABLES
====================================================*/

const cropContent = document.getElementById("cropContent");
const cropTabs = document.querySelectorAll(".crop-tab");

let currentCrop = "wheat";

/*==================================================
                CROP DATABASE
        (Translation Keys Only)
====================================================*/

const crops = {

    wheat:{

        image:"wheat.jpg",

        badge:"wheat_badge",

        title:"wheat_title",

        intro:"wheat_intro",

        basic:{

            scientificName:"wheat_scientific_name",

            family:"wheat_family",

            cropType:"wheat_crop_type",

            season:"wheat_season",

            duration:"wheat_duration"

        },

        cultivation:{

            soil:"wheat_soil",

            climate:"wheat_climate",

            temperature:"wheat_temperature",

            rainfall:"wheat_rainfall",

            sowing:"wheat_sowing",

            seedRate:"wheat_seed_rate",

            irrigation:"wheat_irrigation",

            fertilizer:"wheat_fertilizer"

        },

        protection:{

            diseases:[

                "wheat_disease_1",

                "wheat_disease_2",

                "wheat_disease_3"

            ],

            pests:[

                "wheat_pest_1",

                "wheat_pest_2",

                "wheat_pest_3"

            ],

            prevention:[

                "wheat_prevention_1",

                "wheat_prevention_2",

                "wheat_prevention_3",

                "wheat_prevention_4"

            ]

        },

        harvest:{

            harvesting:"wheat_harvesting",

            maturity:"wheat_maturity",

            yield:"wheat_yield",

            storage:"wheat_storage"

        },

        tip:"wheat_tip"

    },

    rice:{

        image:"rice.jpg",

        badge:"rice_badge",

        title:"rice_title",

        intro:"rice_intro",

        basic:{

            scientificName:"rice_scientific_name",

            family:"rice_family",

            cropType:"rice_crop_type",

            season:"rice_season",

            duration:"rice_duration"

        },

        cultivation:{

            soil:"rice_soil",

            climate:"rice_climate",

            temperature:"rice_temperature",

            rainfall:"rice_rainfall",

            sowing:"rice_sowing",

            seedRate:"rice_seed_rate",

            irrigation:"rice_irrigation",

            fertilizer:"rice_fertilizer"

        },

        protection:{

            diseases:[

                "rice_disease_1",

                "rice_disease_2",

                "rice_disease_3"

            ],

            pests:[

                "rice_pest_1",

                "rice_pest_2",

                "rice_pest_3"

            ],

            prevention:[

                "rice_prevention_1",

                "rice_prevention_2",

                "rice_prevention_3",

                "rice_prevention_4"

            ]

        },

        harvest:{

            harvesting:"rice_harvesting",

            maturity:"rice_maturity",

            yield:"rice_yield",

            storage:"rice_storage"

        },

        tip:"rice_tip"

    },

        cotton:{

        image:"cotton.jpg",

        badge:"cotton_badge",

        title:"cotton_title",

        intro:"cotton_intro",

        basic:{

            scientificName:"cotton_scientific_name",

            family:"cotton_family",

            cropType:"cotton_crop_type",

            season:"cotton_season",

            duration:"cotton_duration"

        },

        cultivation:{

            soil:"cotton_soil",

            climate:"cotton_climate",

            temperature:"cotton_temperature",

            rainfall:"cotton_rainfall",

            sowing:"cotton_sowing",

            seedRate:"cotton_seed_rate",

            irrigation:"cotton_irrigation",

            fertilizer:"cotton_fertilizer"

        },

        protection:{

            diseases:[

                "cotton_disease_1",

                "cotton_disease_2",

                "cotton_disease_3"

            ],

            pests:[

                "cotton_pest_1",

                "cotton_pest_2",

                "cotton_pest_3"

            ],

            prevention:[

                "cotton_prevention_1",

                "cotton_prevention_2",

                "cotton_prevention_3",

                "cotton_prevention_4"

            ]

        },

        harvest:{

            harvesting:"cotton_harvesting",

            maturity:"cotton_maturity",

            yield:"cotton_yield",

            storage:"cotton_storage"

        },

        tip:"cotton_tip"

    },

    groundnut:{

        image:"groundnut.jpg",

        badge:"groundnut_badge",

        title:"groundnut_title",

        intro:"groundnut_intro",

        basic:{

            scientificName:"groundnut_scientific_name",

            family:"groundnut_family",

            cropType:"groundnut_crop_type",

            season:"groundnut_season",

            duration:"groundnut_duration"

        },

        cultivation:{

            soil:"groundnut_soil",

            climate:"groundnut_climate",

            temperature:"groundnut_temperature",

            rainfall:"groundnut_rainfall",

            sowing:"groundnut_sowing",

            seedRate:"groundnut_seed_rate",

            irrigation:"groundnut_irrigation",

            fertilizer:"groundnut_fertilizer"

        },

        protection:{

            diseases:[

                "groundnut_disease_1",

                "groundnut_disease_2",

                "groundnut_disease_3"

            ],

            pests:[

                "groundnut_pest_1",

                "groundnut_pest_2",

                "groundnut_pest_3"

            ],

            prevention:[

                "groundnut_prevention_1",

                "groundnut_prevention_2",

                "groundnut_prevention_3",

                "groundnut_prevention_4"

            ]

        },

        harvest:{

            harvesting:"groundnut_harvesting",

            maturity:"groundnut_maturity",

            yield:"groundnut_yield",

            storage:"groundnut_storage"

        },

        tip:"groundnut_tip"

    }

};

/*==================================================
            PART 2 COMPLETED
====================================================*/

/*==================================================
                HELPER FUNCTIONS
====================================================*/

function infoItem(labelKey, valueKey){

    return `

        <div class="info-item">

            <h4 data-lang="${labelKey}"></h4>

            <p data-lang="${valueKey}"></p>

        </div>

    `;

}

function listItems(items){

    return items.map(item =>

        `<li data-lang="${item}"></li>`

    ).join("");

}

/*==================================================
            GENERATE PREMIUM CROP HTML
====================================================*/

function generateCropHTML(crop){

    return `

    <div class="crop-panel">

        <!--=========================================
                    HEADER
        ==========================================-->

        <div class="crop-header">

            <div class="crop-header-left">

                <span class="crop-badge"
                      data-lang="${crop.badge}"></span>

                <h2 data-lang="${crop.title}"></h2>

                <p class="crop-description"
                   data-lang="${crop.intro}"></p>

            </div>

            <div class="crop-header-right">

                <div class="crop-image">

                    <img src="${crop.image}"
                         alt="Crop Image">

                </div>

            </div>

        </div>

        <!--=========================================
                QUICK INFORMATION
        ==========================================-->

        <div class="quick-info-grid">

            <div class="quick-card">

                <i class='bx bxs-flask'></i>

                <h4 data-lang="scientific_name"></h4>

                <p data-lang="${crop.basic.scientificName}"></p>

            </div>

            <div class="quick-card">

                <i class='bx bx-category'></i>

                <h4 data-lang="family"></h4>

                <p data-lang="${crop.basic.family}"></p>

            </div>

            <div class="quick-card">

                <i class='bx bx-leaf'></i>

                <h4 data-lang="season"></h4>

                <p data-lang="${crop.basic.season}"></p>

            </div>

            <div class="quick-card">

                <i class='bx bx-time-five'></i>

                <h4 data-lang="duration"></h4>

                <p data-lang="${crop.basic.duration}"></p>

            </div>

        </div>

        <!--=========================================
                BASIC INFORMATION
        ==========================================-->

        <section class="crop-section">

            <div class="section-heading">

                <i class='bx bx-detail'></i>

                <h3 data-lang="basic_information"></h3>

            </div>

            <div class="info-grid">

                ${infoItem("scientific_name", crop.basic.scientificName)}

                ${infoItem("family", crop.basic.family)}

                ${infoItem("crop_type", crop.basic.cropType)}

                ${infoItem("season", crop.basic.season)}

                ${infoItem("duration", crop.basic.duration)}

            </div>

        </section>

        <!--=========================================
                CULTIVATION GUIDE
        ==========================================-->

        <section class="crop-section">

            <div class="section-heading">

                <i class='bx bx-leaf'></i>

                <h3 data-lang="cultivation_guide"></h3>

            </div>

            <div class="info-grid">

                ${infoItem("suitable_soil", crop.cultivation.soil)}

                ${infoItem("climate", crop.cultivation.climate)}

                ${infoItem("temperature", crop.cultivation.temperature)}

                ${infoItem("rainfall", crop.cultivation.rainfall)}

                ${infoItem("sowing_time", crop.cultivation.sowing)}

                ${infoItem("seed_rate", crop.cultivation.seedRate)}

                ${infoItem("fertilizer", crop.cultivation.fertilizer)}

                ${infoItem("irrigation", crop.cultivation.irrigation)}

            </div>

        </section>

                <!--=========================================
                PEST & DISEASE MANAGEMENT
        ==========================================-->

        <section class="crop-section">

            <div class="section-heading">

                <i class='bx bx-shield-quarter'></i>

                <h3 data-lang="protection_title"></h3>

            </div>

            <div class="protection-grid">

                <div class="protection-card">

                    <div class="protection-icon">

                        <i class='bx bx-bug'></i>

                    </div>

                    <h4 data-lang="diseases"></h4>

                    <ul>

                        ${listItems(crop.protection.diseases)}

                    </ul>

                </div>

                <div class="protection-card">

                    <div class="protection-icon">

                        <i class='bx bx-virus'></i>

                    </div>

                    <h4 data-lang="pests"></h4>

                    <ul>

                        ${listItems(crop.protection.pests)}

                    </ul>

                </div>

                <div class="protection-card">

                    <div class="protection-icon">

                        <i class='bx bx-check-shield'></i>

                    </div>

                    <h4 data-lang="prevention"></h4>

                    <ul>

                        ${listItems(crop.protection.prevention)}

                    </ul>

                </div>

            </div>

        </section>

        <!--=========================================
                HARVEST & STORAGE
        ==========================================-->

        <section class="crop-section">

            <div class="section-heading">

                <i class='bx bx-package'></i>

                <h3 data-lang="harvest_storage"></h3>

            </div>

            <div class="info-grid">

                ${infoItem("harvesting", crop.harvest.harvesting)}

                ${infoItem("maturity", crop.harvest.maturity)}

                ${infoItem("expected_yield", crop.harvest.yield)}

                ${infoItem("storage", crop.harvest.storage)}

            </div>

        </section>

        <!--=========================================
                    FARMER TIP
        ==========================================-->

        <div class="farmer-tip">

            <div class="tip-icon">

                <i class='bx bxs-bulb'></i>

            </div>

            <div class="tip-content">

                <h3 data-lang="farmer_tip"></h3>

                <p data-lang="${crop.tip}"></p>

            </div>

        </div>

    </div>

    `;

}


/*==================================================
                RENDER CROP
====================================================*/

function renderCrop(cropName){

    const crop = crops[cropName];

    if(!crop || !cropContent) return;

    cropContent.style.opacity = "0";

    cropContent.style.transform = "translateY(20px)";

    setTimeout(()=>{

        cropContent.innerHTML = generateCropHTML(crop);

        /*==========================================
            LANGUAGE SUPPORT
        ==========================================*/

        if(typeof loadLanguage === "function"){

            const currentLanguage =
                localStorage.getItem("agrismart-language") || "en";

            loadLanguage(currentLanguage);

        }

        cropContent.style.opacity = "1";

        cropContent.style.transform = "translateY(0)";

    },250);

}

/*==================================================
                ACTIVE TAB
====================================================*/

function setActiveTab(tab){

    cropTabs.forEach(item=>{

        item.classList.remove("active");

    });

    tab.classList.add("active");

}

/*==================================================
                SWITCH CROP
====================================================*/

cropTabs.forEach(tab=>{

    tab.addEventListener("click",()=>{

        const cropName = tab.dataset.crop;

        currentCrop = cropName;

        renderCrop(cropName);

        setActiveTab(tab);

    });

});

/*==================================================
                FAQ ACCORDION
====================================================*/

const faqItems =
document.querySelectorAll(".faq-item");

faqItems.forEach(item=>{

    const question =
    item.querySelector(".faq-question");

    question.addEventListener("click",()=>{

        const active =
        item.classList.contains("active");

        faqItems.forEach(faq=>{

            faq.classList.remove("active");

        });

        if(!active){

            item.classList.add("active");

        }

    });

});

/*==================================================
                INITIALIZATION
====================================================*/

document.addEventListener("DOMContentLoaded",()=>{

    renderCrop(currentCrop);

    cropContent.style.transition =
        "opacity .35s ease, transform .35s ease";

});

/*==================================================
                    END
====================================================*/