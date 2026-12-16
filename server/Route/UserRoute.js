const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  applicationId: {
    type: String,
    required: true,
  },

  email: {
    type: String, 
    require: true
  }, 

  isActive: { 
    type: Boolean, 
    require: true
  }, 

  role: {
    type: String,
    enum: ["admin", "owner", "tenant", "user"],
    required: true,
    default: "user",
  },
  mobileNumber: {
    type: Number,
    required: true,
  },
 
});

const User = mongoose.model("User", userSchema);

module.exports = User;
