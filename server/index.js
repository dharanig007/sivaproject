const express = require("express");
const bcrypt = require("bcrypt");
const crypto = require("crypto");
const cors = require("cors");
require("dotenv").config();          // 👈 MUST BE FIRST

const connectDB = require("./config/db");
const User = require("./models/User");

const app = express();
app.use(express.json());
app.use(cors());

// 🔌 CONNECT DATABASE
connectDB();

/* ============================
   FORGOT PASSWORD API
============================ */
app.post("/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;
    console.log(email + "mohammed");

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // 🔐 TOKEN GENERATION
    const token = crypto.randomBytes(32).toString("hex");

    user.resetToken = token;
    user.resetTokenExpiry = Date.now() + 10 * 60 * 1000; // 10 mins
    await user.save();

    console.log(
      `🔗 RESET LINK 👉 http://localhost:3001/reset/${token}`
    );

    res.json({ message: "Reset link generated (check console)" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

/* ============================
   RESET PASSWORD API
============================ */
app.post("/reset-password", async (req, res) => {
  try {
    const { token, newPassword } = req.body;

    const user = await User.findOne({
      resetToken: token,
      resetTokenExpiry: { $gt: Date.now() }
    });

    if (!user) {
      return res.status(400).json({ message: "Invalid or expired token" });
    }

    // 🔐 HASH PASSWORD
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // console.log("OLD HASH:", user.password);

    user.password = await bcrypt.hash(newPassword, 10);

    //  console.log("NEW HASH:", user.password);


    user.password = hashedPassword;
    user.resetToken = null;
    user.resetTokenExpiry = null;

    await user.save();

    res.json({ message: "Password reset successful" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }  
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    res.json({ message: " Mohammed verified Login successful ✅" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

app.post("/register", async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1️⃣ Check user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // 2️⃣ Password strength check
    if (password.length < 8) {
      return res.status(400).json({
        message: "Password must be at least 8 characters"
      });
    }

    // 3️⃣ Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4️⃣ Save user
    const user = new User({
      email,
      password: hashedPassword
    });

    await user.save();

    res.json({ message: "Registration successful ✅" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});



/* ============================
   START SERVER
============================ */
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
