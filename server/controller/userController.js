const User = require("../Route/UserRoute");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const bcrypt = require("bcrypt");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { JWT_SECRET } = require("../config");
const { signupUser, loginUser } = require("../Services/AuthService");

const ALLOWED_ROLES = ["admin", "owner", "tenant", "user"];

const handleCreateUser = async (req, res) => {
  try {
    const {
      username,
      email,
      password,
      mobileNumber,
    } = req.body;

    // 1. Call centralized Authentication Service
    const authResponse = await signupUser(email, password);

    // 2. Get Authentication user ID
    const { applicationId, role, isActive } = authResponse.user;

    // 3. Create PG Management user profile
    const newUser = await User.create({
      applicationId,
      username,
      email,
      isActive,
      mobileNumber,
    });

    // 4. Return response to frontend
    return res.status(201).json({
      message: "User registered successfully",
      user: {
        id: newUser._id,
        applicationId,
        username: newUser.username,
        mobileNumber: newUser.mobileNumber,
        role,
      },
    });
  } catch (error) {
    console.error("Signup Error:", error.message);

    if (error.response) {
      return res.status(error.response.status).json({
        message: error.response.data.message,
      });
    }

    return res.status(500).json({
      message: "User registration failed",
    });
  }
};

const handleLogoin = async (req, res) => {
  const email =
    typeof req.body.email === "string"
      ? req.body.email.trim().toLowerCase()
      : "";
  const { password } = req.body;
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (!emailRegex.test(email) || !password)
    return res.status(400).json({ errorInfo: "Invalid Credentials" });

  const users = await User.find({ isActive: true });

  try {
    // 1. Call centralized Authentication Service
    const authResponse = await loginUser(email, password);

    const existingUser = await User.findOne({ email: authResponse.user.email });
 
    const token = jwt.sign({ sub: authResponse.user.id.toString() }, JWT_SECRET, {
      expiresIn: "8h",
    });
    res.cookie("uid", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 8 * 60 * 60 * 1000,
    });
    return res.status(200).json({
      message: "Login success",
      token,
      user: {
        id: existingUser._id.toString(),
        email: existingUser.email,
        role: existingUser.role,
        mobileNumber: existingUser.mobileNumber,
      },
    });
  } catch (err) {
    console.error("Login failed:", err);
    return res.status(500).json({ error: "Unable to log in" });
  }
};

const handleGetUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select("-password -profileImage -aadharCard")
      .lean();
    return res.status(200).json({ users });
  } catch (err) {
    console.error("Unable to retrieve users:", err);
    return res.status(500).json({ error: "Unable to retrieve users" });
  }
};

module.exports = {
  handleLogoin,
  handleCreateUser,
  handleGetUsers,
};
