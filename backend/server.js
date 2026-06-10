console.log(" THIS SERVER FILE IS RUNNING");

const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const priceRoute = require("./routes/price");

const predictRoute = require("./routes/predict");
const db = require("./db");

const app = express();
const PORT = 4000;


app.use(cors());
app.use(express.json());


// routes
app.use("/predict", predictRoute);
app.use("/price", priceRoute);
// register
app.post("/register", async (req, res) => {

    // console.log(" REGISTER HIT");

    try {

        const { name, email, password } = req.body;

        // Check if user already exists
        const checkSql =
            "SELECT * FROM users WHERE email = ?";

        db.query(checkSql, [email], async (err, result) => {

            if (err) {

                console.log(err);

                return res.status(500).json({
                    success: false,
                    message: "Database error"
                });
            }

            // User exists
            if (result.length > 0) {

                return res.json({
                    success: false,
                    message: "User already exists"
                });
            }

            // Encrypt password
            const hashedPassword =
                await bcrypt.hash(password, 10);

            // Insert user
            const insertSql =
                "INSERT INTO users (username, email, password) VALUES (?, ?, ?)";

            db.query(

                insertSql,

                [name, email, hashedPassword],

                (err, result) => {

                    if (err) {

                        console.log(err);

                        return res.status(500).json({
                            success: false,
                            message: "Registration failed"
                        });
                    }

                    res.json({
                        success: true,
                        message: "Register successful"
                    });
                }
            );
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
});

// login

app.post("/login", (req, res) => {

    console.log("🔥 LOGIN HIT");

    try {

        const { email, password } = req.body;

        const sql =
            "SELECT * FROM users WHERE email = ?";

        db.query(sql, [email], async (err, result) => {

            if (err) {

                console.log(err);

                return res.status(500).json({
                    success: false,
                    message: "Database error"
                });
            }

            // User not found
            if (result.length === 0) {

                return res.json({
                    success: false,
                    message: "User not found"
                });
            }

            const user = result[0];

            // Compare password
            const validPassword =
                await bcrypt.compare(password, user.password);

            if (!validPassword) {

                return res.json({
                    success: false,
                    message: "Invalid credentials"
                });
            }

            res.json({
                success: true,
                message: "Login successful"
            });
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
});



app.get("/", (req, res) => {

    res.send(" Server is alive");
});



app.listen(PORT, () => {

    console.log(` Server running on http://localhost:${PORT}`);
});