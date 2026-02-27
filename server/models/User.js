// const mongoose = require("mongoose");

// const userSchema = new mongoose.Schema({
//   email: { type: String, unique: true },
//   password: String,
//   passwordResetToken: String,
//   passwordResetExpires: Date,
// });

// module.exports = mongoose.model("User", userSchema);

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  resetToken: {
    type: String,
    default: null
  },
  resetTokenExpiry: {
    type: Date,
    default: null
  }
});

module.exports = mongoose.model("User", userSchema);