// const express = require("express");
// const crypto = require("crypto");
// const bcrypt = require("bcrypt");
// const nodemailer = require("nodemailer");
// const User = require("../models/User");

// const router = express.Router();


// // =========================
// // FORGOT PASSWORD
// // =========================
// router.post("/forgot-password", async (req, res) => {
//   const user = await User.findOne({ email: req.body.email });
//   if (!user) return res.json({ message: "User not found" });

//   const resetToken = crypto.randomBytes(32).toString("hex");
//   const hashedToken = crypto.createHash("sha256").update(resetToken).digest("hex");

//   user.passwordResetToken = hashedToken;
//   user.passwordResetExpires = Date.now() + 15 * 60 * 1000;
//   await user.save();

//   const transporter = nodemailer.createTransport({
//     service: "Gmail",
//     auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
//   });

//   const resetURL = `http://localhost:3000/reset-password/${resetToken}`;

//   await transporter.sendMail({
//     to: user.email,
//     subject: "Password Reset",
//     html: `<a href="${resetURL}">Reset Password</a>`,
//   });

//   res.json({ message: "Reset link sent to email" });
// });


// // =========================
// // RESET PASSWORD
// // =========================
// router.post("/reset-password/:token", async (req, res) => {
//   const hashedToken = crypto
//     .createHash("sha256")
//     .update(req.params.token)
//     .digest("hex");

//   const user = await User.findOne({
//     passwordResetToken: hashedToken,
//     passwordResetExpires: { $gt: Date.now() },
//   });

//   if (!user) return res.json({ message: "Token invalid or expired" });

//   user.password = await bcrypt.hash(req.body.password, 10);
//   user.passwordResetToken = undefined;
//   user.passwordResetExpires = undefined;
//   await user.save();

//   res.json({ message: "Password reset successful" });
// });

// module.exports = router;
