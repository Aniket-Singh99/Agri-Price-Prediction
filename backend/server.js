console.log("🔥 THIS SERVER FILE IS RUNNING");
const express = require("express");
const cors = require("cors");
const predictRoute = require("./routes/predict");


const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());
app.use("/predict", predictRoute);

let users = [];

/* ===== REGISTER ===== */
app.post("/register", (req, res) => {
    console.log("🔥 REGISTER HIT");

    const { name, email, password } = req.body;

    const userExists = users.find(u => u.email === email);

    if (userExists) {
        return res.json({ success: false, message: "User already exists" });
    }

    users.push({ name, email, password });

    res.json({ success: true, message: "Register successful" });
});

/* ===== LOGIN ===== */
app.post("/login", (req, res) => {
    console.log("🔥 LOGIN HIT");

    const { email, password } = req.body;

    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        res.json({ success: true, message: "Login successful" });
    } else {
        res.json({ success: false, message: "Invalid credentials" });
    }
});


app.get("/", (req, res) => res.send("Server is alive"));

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});