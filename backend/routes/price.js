const express = require("express");
const router = express.Router();
const axios = require("axios");

/*
    DEMO MARKET PRICES
    
*/

const marketPrices = {
    delhi: {
        wheat: 2450,
        rice: 3200,
        tomato: 1800,
        potato: 1400,
        onion: 2200
    },

    mumbai: {
        wheat: 2500,
        rice: 3300,
        tomato: 2000,
        potato: 1500,
        onion: 2400
    },

    jaipur: {
        wheat: 2350,
        rice: 3000,
        tomato: 1700,
        potato: 1300,
        onion: 2100
    }
};

router.post("/", async (req, res) => {

    try {

        const { crop, city } = req.body;

        const selectedCity = city.toLowerCase();

        let price = 2000;

        if (
            marketPrices[selectedCity] &&
            marketPrices[selectedCity][crop]
        ) {
            price = marketPrices[selectedCity][crop];
        }

        res.json({
            success: true,
            crop: crop,
            city: city,
            current_price: price
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Error fetching price"
        });
    }
});

module.exports = router;