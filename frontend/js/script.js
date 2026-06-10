// Wait for DOM to load
document.addEventListener("DOMContentLoaded", function () {

    // ===================== GLOBAL CHART =====================
    let chart;

    // ===================== SLIDER =====================
    let index = 0;

    const slides = document.getElementById("slides");
    const dots = document.querySelectorAll(".dot");

    const totalSlides = slides ? slides.children.length : 0;

    let interval;

    function showSlide(i) {

        if (!slides) return;

        if (i >= totalSlides) {
            index = 0;
        }
        else if (i < 0) {
            index = totalSlides - 1;
        }
        else {
            index = i;
        }

        slides.style.transform =
            `translateX(-${index * 100}%)`;

        dots.forEach(dot =>
            dot.classList.remove("active")
        );

        if (dots[index]) {
            dots[index].classList.add("active");
        }
    }

    window.nextSlide = () => showSlide(index + 1);

    window.prevSlide = () => showSlide(index - 1);

    window.goToSlide = (i) => showSlide(i);

    function startSlider() {
        interval = setInterval(nextSlide, 2000);
    }

    function stopSlider() {
        clearInterval(interval);
    }

    const slider = document.querySelector(".slider");

    if (slider) {

        slider.addEventListener(
            "mouseenter",
            stopSlider
        );

        slider.addEventListener(
            "mouseleave",
            startSlider
        );

        startSlider();
    }

    // ===================== LOCATION TOGGLE =====================
    window.toggleLocationMode = function () {

        const mode =
            document.querySelector(
                'input[name="locationMode"]:checked'
            ).value;

        const cityInput =
            document.getElementById("city");

        if (mode === "auto") {

            cityInput.disabled = true;

            cityInput.placeholder =
                "Using current location...";

        }
        else {

            cityInput.disabled = false;

            cityInput.placeholder =
                "Enter city (e.g. Delhi)";
        }
    };

    // ===================== GPS FUNCTION =====================
    async function getCurrentLocation() {

        return new Promise((resolve, reject) => {

            navigator.geolocation.getCurrentPosition(

                (pos) => {

                    resolve({
                        lat: pos.coords.latitude,
                        lon: pos.coords.longitude
                    });

                },

                (err) => reject(err)
            );
        });
    }

    // ===================== GRAPH FUNCTION =====================
    function drawChart(history, crop) {

        const ctx =
            document.getElementById("priceChart")
            .getContext("2d");

        if (chart) {
            chart.destroy();
        }

        chart = new Chart(ctx, {

            type: "line",

            data: {

                labels: [
                    "Jan", "Feb", "Mar",
                    "Apr", "May", "Jun",
                    "Jul", "Aug", "Sep",
                    "Oct", "Nov", "Dec"
                ],

                datasets: [{

                    label: `${crop} Price Trend`,

                    data: history,

                    borderWidth: 3,

                    tension: 0.3,

                    fill: false
                }]
            },

            options: {

                responsive: true,

                plugins: {

                    legend: {
                        display: true
                    }
                }
            }
        });
    }

    // ===================== CURRENT PRICE =====================
    window.getPrice = async function () {

    const cropInput =
        document.getElementById("crop");

    const result =
        document.getElementById("result");

    const mode =
        document.querySelector(
            'input[name="locationMode"]:checked'
        ).value;

    const cityInput =
        document.getElementById("city");

    if (!cropInput || !result) return;

    let city = "Delhi";

    try {

        result.innerText =
            "Fetching current market price...";

        // ================= LOCATION =================

        if (mode === "auto") {

            city = "Current Location";

        }
        else {

            city = cityInput.value || "Delhi";
        }

        // ================= API CALL =================

        const response = await fetch(
            "http://localhost:4000/price",
            {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    crop: cropInput.value, // 🔥 SEND STRING

                    city: city
                })
            }
        );

        const res = await response.json();

        // ================= DISPLAY =================

        result.innerText =
            `Current ${res.crop} price in ${res.city} is ₹${res.current_price}`;

    }
    catch (error) {

        console.error(error);

        result.innerText =
            "Error fetching current price";
    }
};

    // ===================== ML PREDICTION =====================
    window.predictPrice = async function () {

        const cropInput =
            document.getElementById("crop");

        const result =
            document.getElementById("result");

        if (!cropInput || !result) return;

        const cropMap = {
            wheat: 0,
            rice: 1,
            tomato: 2,
            potato: 3,
            onion: 4
        };

        try {

            result.innerText =
                "Predicting future price...";

            const data = {

                crop: cropMap[cropInput.value],

                month: new Date().getMonth() + 1
            };

            const response = await fetch(
                "http://127.0.0.1:5000/predict",
                {

                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(data)
                }
            );

            const res = await response.json();

            result.innerText =
                `Predicted price of ${cropInput.value} is ₹${res.predicted_price}`;

            // Draw graph
            drawChart(
                res.history,
                cropInput.value
            );

        }
        catch (error) {

            console.error(error);

            result.innerText =
                "Error fetching prediction";
        }
    };

    // ===================== LANGUAGE =====================
    const translations = {

        en: {
            home: "Home",
            dashboard: "Dashboard",
            login: "Login",
            priceTitle: "Check Crop Price",
            getPrice: "Get Price",
            predict: "Predict Price",
            footer:
                "© 2026 AgriPredict | Made for Smart Agriculture",
            slide1: "Smart Farming",
            slide2: "Predict Prices",
            slide3: "Empowering Farmers"
        },

        hi: {
            home: "होम",
            dashboard: "डैशबोर्ड",
            login: "लॉगिन",
            priceTitle: "फसल का मूल्य जांचें",
            getPrice: "मूल्य देखें",
            predict: "मूल्य अनुमान",
            footer:
                "© 2026 एग्रीप्रेडिक्ट | स्मार्ट खेती के लिए",
            slide1: "स्मार्ट खेती",
            slide2: "मूल्य भविष्यवाणी",
            slide3: "किसानों को सशक्त बनाना"
        }
    };

    window.changeLanguage = function (lang) {

        document.getElementById("navHome").innerText =
            translations[lang].home;

        document.getElementById("navDashboard").innerText =
            translations[lang].dashboard;

        document.getElementById("navLogin").innerText =
            translations[lang].login;

        document.getElementById("priceTitle").innerText =
            translations[lang].priceTitle;

        document.getElementById("btnGetPrice").innerText =
            translations[lang].getPrice;

        document.getElementById("btnPredict").innerText =
            translations[lang].predict;

        document.getElementById("footerText").innerText =
            translations[lang].footer;

        document.getElementById("slide1Title").innerText =
            translations[lang].slide1;

        document.getElementById("slide2Title").innerText =
            translations[lang].slide2;

        document.getElementById("slide3Title").innerText =
            translations[lang].slide3;
    };

});