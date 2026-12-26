const User = require("../Route/UserRoute");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const bcrypt = require("bcrypt");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { JWT_SECRET } = require("../config");
const {
  signupUser,
  loginUser,
  forgotPassword,
} = require("../Services/AuthService");

const ALLOWED_ROLES = ["admin", "owner", "tenant", "user"];

const handleCreateUser = async (req, res) => {
  try {
    const { username, email, password, mobileNumber } = req.body;

    const authResponse = await signupUser(email, password);

    const { applicationId, role, isActive } = authResponse.user;

    const newUser = await User.create({
      applicationId,
      username,
      email,
      isActive,
      mobileNumber,
    });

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
    const authResponse = await loginUser(email, password);

    const existingUser = await User.findOne({ email: authResponse.user.email });

    const token = jwt.sign(
      { sub: authResponse.user.id.toString() },
      JWT_SECRET,
      {
        expiresIn: "8h",
      },
    );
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
    return res.status(500).json({ error: "Unable to log in" });
  }
};

const handleForgotPassword = async (req, res) => {
  try {
    const { password } = req.body;

    const updatePassword = await forgotPassword("PG001", password);
    if (updatePassword.status == 200) {
      return res.status(200).json(updatePassword.data);
    }
  } catch (error) {
    return res.status(500).json({ error: "Unable to Update password" });
  }
};

const handleGetUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select("-password -profileImage -aadharCard")
      .lean();
    return res.status(200).json({ users });
  } catch (err) {
    return res.status(500).json({ error: "Unable to retrieve users" });
  }
};

const handleCheckEmail = async (req, res) => {
  try {
    const { email } = req.body;

    if (typeof email !== "string" || !email.trim()) {
      return res.status(400).json({
        message: "Email is required",
      });
    }

    const existingUser = await User.findOne({
      email: email.trim().toLowerCase(),
    });

    if (!existingUser) {
      return res.status(404).json({
        exists: false,
        message: "User does not exist",
      });
    }
    
    return res
      .status(200)
      .json({ exists: true, email: email, message: "Email is registered" });
  } catch (error) {
    return res.status(500).json({
      message: "Unable to verify email",
    });
  }
};

module.exports = {
  handleLogoin,
  handleCheckEmail,
  handleCreateUser,
  handleGetUsers,
  handleForgotPassword,
};
