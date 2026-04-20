const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const path = require('path');

const app = express();

// 🔥 MIDDLEWARE
app.use(cors());
app.use(express.json());

// 🔥 SERVE FRONTEND (IMPORTANT)
app.use(express.static(path.join(__dirname)));

// 🔥 CONNECT MONGODB
mongoose.connect("mongodb://Kanishk:1234@ac-vl5ukn2-shard-00-00.qoegnao.mongodb.net:27017,ac-vl5ukn2-shard-00-01.qoegnao.mongodb.net:27017,ac-vl5ukn2-shard-00-02.qoegnao.mongodb.net:27017/?ssl=true&replicaSet=atlas-docurc-shard-0&authSource=admin&appName=Cluster0")
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.log("❌ MongoDB Error:", err));


// 🔥 SCHEMA
const userSchema = new mongoose.Schema({
    username: { type: String, unique: true },
    password: String
});

const User = mongoose.model("User", userSchema);


// 🚀 SIGNUP
app.post('/signup', async (req, res) => {
    const { username, password } = req.body;

    try {
        const existingUser = await User.findOne({ username });

        if (existingUser) {
            return res.send("User already exists");
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            username,
            password: hashedPassword
        });

        await newUser.save();

        res.send("Signup Successful");

    } catch (err) {
        console.log(err);
        res.send("Error in Signup");
    }
});


// 🚀 LOGIN
app.post('/login', async (req, res) => {
    const { username, password } = req.body;

    try {
        const user = await User.findOne({ username });

        if (!user) {
            return res.send("User not found");
        }

        const match = await bcrypt.compare(password, user.password);

        if (match) {
            res.send("Login Successful");
        } else {
            res.send("Invalid Credentials");
        }

    } catch (err) {
        console.log(err);
        res.send("Error in Login");
    }
});


// 🔥 NEW PAYMENT ROUTE (ADDED)
app.post('/payment', async (req, res) => {
    const { name, phone, date } = req.body;

    try {
        console.log("💰 New Payment Received:");
        console.log("Name:", name);
        console.log("Phone:", phone);
        console.log("Date:", date);

        res.send("Payment Details Submitted Successfully");

    } catch (err) {
        console.log(err);
        res.send("Error in Payment");
    }
});


// 🔥 DEFAULT ROUTE
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});


// 🚀 START SERVER
app.listen(3000, () => {
    console.log("🚀 Server running on http://localhost:3000");
});