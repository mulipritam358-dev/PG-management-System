import axios from "axios";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const mobileRegex = /^[6-9]\d{9}$/;

export const validateLogin = (values) => {
  const errors = {};

  if (!values.email.trim()) {
    errors.email = "Email is required";
  } else if (!emailRegex.test(values.email.trim())) {
    errors.email = "Please enter a valid email address";
  }

  if (!values.password) {
    errors.password = "Password is required";
  }

  return errors;
};

export const validateSignup = (values) => {
  const errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Full name is required";
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = "Enter at least 2 characters";
  }
 
  if (!values.email.trim()) {
    errors.email = "Email is required";
  } else if (!emailRegex.test(values.email.trim())) {
    errors.email = "Please enter a valid email address";
  }

  if (!values.mobileNumber.trim()) {
    errors.mobileNumber = "Contact number is required";
  } else if (!mobileRegex.test(values.mobileNumber)) {
    errors.mobileNumber = "Enter a valid 10-digit mobile number";
  }

  if (!values.password) {
    errors.password = "Password is required";
  } else if (values.password.length < 8) {
    errors.password = "Minimum 8 characters required";
  } else if (!/[A-Z]/.test(values.password)) {
    errors.password = "Include one uppercase letter";
  } else if (!/[a-z]/.test(values.password)) {
    errors.password = "Include one lowercase letter";
  } else if (!/[0-9]/.test(values.password)) {
    errors.password = "Include one number";
  } else if (!/[^A-Za-z0-9\s]/.test(values.password)) {
    errors.password = "Include one special character";
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = "Please confirm your password";
  } else if (values.password !== values.confirmPassword) {
    errors.confirmPassword = "Passwords do not match";
  }

  if (!values.terms) {
    errors.terms = "Please accept the terms and conditions";
  }

  return errors;
};

export const getPasswordStrength = (password) => {
  let score = 0;

  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9\s]/.test(password)) score++;

  return score;
};

export const verifyEmailForPassword = async (payload) => {
  const responce = await axios.post("http://localhost:8081/api/verifyEmail", payload)

  return responce?.data
}