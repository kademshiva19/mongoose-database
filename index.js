const express = require("express");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");

const { UserModel, TodoModel } = require("./db");

require("dotenv").config();

const app = express();
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET;

// Signup API

app.post("/signup", async function(req, res) {
    try {
        const email = req.body.email;
        const password = req.body.password;
        const name = req.body.name;

        await UserModel.create({
            email: email,
            password: password,
            name: name
        });

        res.json({
            message: "User created successfully"
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Signup failed"
        });
    }
});


// Signin API
app.post("/signin", async function (req, res) {
    try {
        const { email, password } = req.body;

        const user = await UserModel.findOne({
            email,
            password
        });

        if (user) {
            const token = jwt.sign(
                { id: user._id },
                JWT_SECRET
            );

            res.json({
                token: token
            });
        } else {
            res.status(403).json({
                message: "Incorrect credentials"
            });
        }

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Signin failed"
        });
    }
});

// Todo API
app.post("/todo", function (req, res) {

});

// Get todos API
app.get("/todos", function (req, res) {

});

// Start server after MongoDB connection
async function startServer() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected");

        app.listen(3000, function () {
            console.log("Server running on port 3000");
        });

    } catch (error) {
        console.log("Error in DB connection:", error.message);
    }
}

startServer();

app.listen(3000);
