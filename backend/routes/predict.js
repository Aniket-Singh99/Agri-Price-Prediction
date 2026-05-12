const express = require("express");
const axios = require("axios");

const router = express.Router();

router.post("/", async (req, res) => {
    try {
        const response = await axios.post("http://127.0.0.1:5000/predict", {
            crop: req.body.crop,
            month: req.body.month,
            rainfall: req.body.rainfall
        });

        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: "ML error" });
    }
});

module.exports = router;