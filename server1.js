const express = require("express");
const jwt = require("jsonwebtoken");

const app = express();

app.use(express.json());

const SECRET_KEY = "mysecretkey";
function verifyToken(req, res, next) {

    const token = req.headers.authorization;

    if (!token) {
        return res.status(401).json({
            message: "Token Required"
        });
    }

    try {
        const decoded = jwt.verify(token, SECRET_KEY);

        req.user = decoded;

        next();
    }
    catch (err) {
        return res.status(401).json({
            message: "Invalid Token"
        });
    }
}

app.get("/", (req, res) => {
    res.send("Server Running");
});

app.post("/login", (req, res) => {

    const { username, password } = req.body;

    if (username === "admin" && password === "1234") {

        const token = jwt.sign(
            { username },
            SECRET_KEY,
            { expiresIn: "1h" }
        );

        return res.json({ token });
    }

    res.status(401).json({
        message: "Invalid Credentials"
    });
});

app.get("/profile", verifyToken, (req, res) => {

    res.json({
        message: "Profile Accessed",
        user: req.user
    });

});

app.get("/dashboard", verifyToken, (req, res) => {

    res.json({
        message: "Welcome to Dashboard",
        user: req.user
    });

});

app.listen(3000, () => {
    console.log("Server Running on Port 3000");
});