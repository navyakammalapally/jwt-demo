const express = require("express");
const jwt = require("jsonwebtoken");

const app = express();

app.use(express.json());

const SECRET_KEY = "mysecretkey";
app.post("/login", (req, res) => {

    const { username, password } = req.body;

    if (username === "admin" && password === "1234") {

        const token = jwt.sign(
            { username },
            SECRET_KEY,
            { expiresIn: "1h" }
        );

        return res.json({
            message: "Login Successful",
            token
        });
    }

    res.status(401).json({
        message: "Invalid Credentials"
    });
});
app.get("/profile", (req, res) => {

    const token = req.headers.authorization;

    if (!token) {
        return res.status(401).json({
            message: "Token Required"
        });
    }

    try {

        const user = jwt.verify(
            token,
            SECRET_KEY
        );

        res.json({
            message: "Welcome",
            user
        });

    } catch (err) {

        res.status(401).json({
            message: "Invalid Token"
        });

    }
});

app.listen(3000, () => {
    console.log("Server Running on Port 3000");
});
