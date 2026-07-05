// Import mongoose
const mongoose = require("mongoose");

// Create the schema for the User collection
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  age: {
    type: Number,
    required: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
  },
});

// Export the model
module.exports = mongoose.model("User", userSchema);