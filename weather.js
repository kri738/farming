/*==================================================
            AGRISMART - WEATHER.JS
        Developer : Krish Patel
        Version : 2.0
====================================================*/

"use strict";

/*==================================================
                API CONFIGURATION
====================================================*/

const API_KEY = "144012a0c31a8c4da7b5963bc1348832";

const CURRENT_API =
    "https://api.openweathermap.org/data/2.5/weather";

const FORECAST_API =
    "https://api.openweathermap.org/data/2.5/forecast";

/*==================================================
                DOM ELEMENTS
====================================================*/

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");

/* Dashboard */

const weatherIcon = document.getElementById("weatherIcon");
const temperature = document.getElementById("temperature");
const feelsLike = document.getElementById("feelsLike");
const cityName = document.getElementById("cityName");
const weatherCondition = document.getElementById("weatherCondition");
const weatherStatus = document.getElementById("weatherStatus");
const lastUpdated = document.getElementById("lastUpdated");

/* Highlights */

const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const visibility = document.getElementById("visibility");
const pressure = document.getElementById("pressure");
const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");
const rainChance = document.getElementById("rainChance");
const uvIndex = document.getElementById("uvIndex");

/* Forecast */

const hourlyForecast =
    document.getElementById("hourlyForecast");

const weeklyForecast =
    document.getElementById("weeklyForecast");

/* Farming Advice */

const irrigationAdvice =
    document.getElementById("irrigationAdvice");

const sprayingAdvice =
    document.getElementById("sprayingAdvice");

const harvestingAdvice =
    document.getElementById("harvestingAdvice");

/*==================================================
                DEFAULT CITY
====================================================*/

let currentCity =
    localStorage.getItem("agrismart-city") || "Rajkot";

/*==================================================
            SAVE LAST CITY
====================================================*/

function saveCity(city){

    localStorage.setItem(
        "agrismart-city",
        city
    );

}

/*==================================================
            SEARCH CITY
====================================================*/

function searchCity(){

    const city =
        cityInput.value.trim();

    if(city === ""){

        alert("Please enter a city name.");

        return;

    }

    currentCity = city;

    saveCity(city);

    loadWeather(city);

}

/*==================================================
            CURRENT LOCATION
====================================================*/

function getCurrentLocation(){

    if(!navigator.geolocation){

        alert("Geolocation is not supported.");

        return;

    }

    navigator.geolocation.getCurrentPosition(

        position=>{

            const lat = position.coords.latitude;

            const lon = position.coords.longitude;

            loadWeatherByLocation(lat,lon);

        },

        ()=>{

            alert("Unable to get location.");

        }

    );

}

/*==================================================
            EVENT LISTENERS
====================================================*/

searchBtn.addEventListener(
    "click",
    searchCity
);

cityInput.addEventListener(
    "keydown",
    e=>{

        if(e.key==="Enter"){

            searchCity();

        }

    }
);

locationBtn.addEventListener(
    "click",
    getCurrentLocation
);

/*==================================================
            LOAD WEATHER DATA
====================================================*/

async function loadWeather(city){

    showLoading();

    try{

        /* Current Weather */

        const currentResponse = await fetch(

            `${CURRENT_API}?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`

        );

        if(!currentResponse.ok){

            throw new Error("City not found");

        }

        const currentData = await currentResponse.json();

        /* Forecast */

        const forecastResponse = await fetch(

            `${FORECAST_API}?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`

        );

        if(!forecastResponse.ok){

            throw new Error("Forecast unavailable");

        }

        const forecastData = await forecastResponse.json();

        renderCurrentWeather(currentData);

        renderHighlights(currentData, forecastData);

        renderHourlyForecast(forecastData);

        renderWeeklyForecast(forecastData);

        updateFarmingAdvice(currentData);

    }

    catch(error){

        console.error(error);

        showError("Unable to fetch weather data.");

    }

    finally{

        hideLoading();

    }

}

/*==================================================
        LOAD WEATHER BY LOCATION
====================================================*/

async function loadWeatherByLocation(lat, lon){

    showLoading();

    try{

        /* Current Weather */

        const currentResponse = await fetch(

            `${CURRENT_API}?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`

        );

        if(!currentResponse.ok){

            throw new Error("Location weather unavailable");

        }

        const currentData = await currentResponse.json();

        /* Forecast */

        const forecastResponse = await fetch(

            `${FORECAST_API}?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`

        );

        if(!forecastResponse.ok){

            throw new Error("Forecast unavailable");

        }

        const forecastData = await forecastResponse.json();

        currentCity = currentData.name;

        saveCity(currentCity);

        renderCurrentWeather(currentData);

        renderHighlights(currentData, forecastData);

        renderHourlyForecast(forecastData);

        renderWeeklyForecast(forecastData);

        updateFarmingAdvice(currentData);

    }

    catch(error){

        console.error(error);

        showError("Unable to fetch weather data.");

    }

    finally{

        hideLoading();

    }

}

/*==================================================
            LOADING
====================================================*/

function showLoading(){

    temperature.textContent = "...";

    weatherCondition.textContent = "Loading Weather...";

}

function hideLoading(){

    /* Reserved for future loader */

}

/*==================================================
            ERROR
====================================================*/

function showError(message){

    temperature.textContent = "--°C";

    weatherCondition.textContent = message;

}

/*==================================================
            RENDER CURRENT WEATHER
====================================================*/

function renderCurrentWeather(data){

    temperature.textContent =
        `${Math.round(data.main.temp)}°C`;

    feelsLike.textContent =
        `${Math.round(data.main.feels_like)}°C`;

    cityName.textContent =
        `${data.name}, ${data.sys.country}`;

    weatherCondition.textContent =
        data.weather[0].main;

    weatherStatus.textContent =
        data.weather[0].description;

    lastUpdated.textContent =
        new Date().toLocaleTimeString([],{

            hour:"2-digit",

            minute:"2-digit"

        });

    weatherIcon.src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

    weatherIcon.alt =
        data.weather[0].description;

}

/*==================================================
            WEATHER HIGHLIGHTS
====================================================*/

function renderHighlights(currentData, forecastData){

    humidity.textContent =
        `${currentData.main.humidity}%`;

    windSpeed.textContent =
        `${(currentData.wind.speed * 3.6).toFixed(1)} km/h`;

    visibility.textContent =
        `${(currentData.visibility / 1000).toFixed(1)} km`;

    pressure.textContent =
        `${currentData.main.pressure} hPa`;

    sunrise.textContent =
        formatTime(currentData.sys.sunrise);

    sunset.textContent =
        formatTime(currentData.sys.sunset);

    /* Rain Probability */

    const rainProbability = forecastData.list[0].pop || 0;

    rainChance.textContent =
        `${Math.round(rainProbability * 100)}%`;

    /* UV Index */

    uvIndex.textContent = "N/A";

}

/*==================================================
        FORMAT UNIX TIME
====================================================*/

function formatTime(unix){

    return new Date(unix*1000)

        .toLocaleTimeString([],{

            hour:"2-digit",

            minute:"2-digit"

        });

}

/*==================================================
        HOURLY FORECAST
====================================================*/

function renderHourlyForecast(data){

    hourlyForecast.innerHTML="";

    data.list

        .slice(0,8)

        .forEach(item=>{

            hourlyForecast.innerHTML += `

            <div class="hour-card">

                <p>

                    ${new Date(item.dt_txt)

                        .toLocaleTimeString([],{

                            hour:"numeric"

                        })}

                </p>

                <img

                    src="https://openweathermap.org/img/wn/${item.weather[0].icon}.png"

                    alt="${item.weather[0].description}">

                <h4>

                    ${Math.round(item.main.temp)}°C

                </h4>

            </div>

            `;

        });

}

/*==================================================
            WEEKLY FORECAST
====================================================*/

function renderWeeklyForecast(data){

    weeklyForecast.innerHTML="";

    const usedDays=[];

    data.list.forEach(item=>{

        const date =
            new Date(item.dt_txt);

        const day =
            date.toLocaleDateString([],{

                weekday:"short"

            });

        if(!usedDays.includes(day)){

            usedDays.push(day);

            weeklyForecast.innerHTML += `

            <div class="day-card">

                <h4>${day}</h4>

                <img

                    src="https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png"

                    alt="${item.weather[0].description}">

                <p>

                    ${Math.round(item.main.temp)}°C

                </p>

            </div>

            `;

        }

    });

}

/*==================================================
            FARMING ADVISORY
====================================================*/

function updateFarmingAdvice(data){

    const temperature = data.main.temp;

    const humidityValue = data.main.humidity;

    const weather = data.weather[0].main.toLowerCase();

    /* Irrigation */

    if(weather.includes("rain")){

        irrigationAdvice.textContent =
            "Rain is expected. Postpone irrigation to save water.";

    }

    else if(temperature >= 35){

        irrigationAdvice.textContent =
            "High temperature detected. Irrigate crops early morning or evening.";

    }

    else{

        irrigationAdvice.textContent =
            "Weather is suitable for regular irrigation.";

    }

    /* Spraying */

    if(data.wind.speed > 8){

        sprayingAdvice.textContent =
            "Strong wind detected. Avoid pesticide spraying.";

    }

    else{

        sprayingAdvice.textContent =
            "Good weather for pesticide spraying.";

    }

    /* Harvesting */

    if(weather.includes("rain")){

        harvestingAdvice.textContent =
            "Rain is expected. Delay harvesting until weather improves.";

    }

    else if(humidityValue > 85){

        harvestingAdvice.textContent =
            "High humidity detected. Harvest only after crops become dry.";

    }

    else{

        harvestingAdvice.textContent =
            "Weather conditions are suitable for harvesting.";

    }

}

/*==================================================
            FAQ ACCORDION
====================================================*/

document.querySelectorAll(".faq-item").forEach(item=>{

    const question =
        item.querySelector(".faq-question");

    question.addEventListener("click",()=>{

        item.classList.toggle("active");

    });

});

/*==================================================
            INITIALIZATION
====================================================*/

document.addEventListener("DOMContentLoaded",()=>{

    cityInput.value = currentCity;

    loadWeather(currentCity);

});

/*==================================================
            END OF FILE
====================================================*/