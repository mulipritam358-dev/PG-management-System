import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

import {
  FiMail,
  FiHome,
  FiArrowLeft,
  FiCheck,
  FiAlertCircle,
  FiSend,
  FiLock,
  FiEye,
  FiEyeOff,
} from "react-icons/fi";

import { verifyEmailForPassword } from "./AuthValidations";
import axios from "axios";

function VerifyEmail() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState(false);
  const [resetMessage, setResetmessage] = useState("");

  // New states
  const [isEmailVerified, setIsEmailVerified] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordErrors, setPasswordErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const submittingRef = useRef(false);
  const emailRef = useRef(null);

  // Email validation
  const validateEmail = (value) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!value.trim()) {
      return "Email address is required";
    }

    if (!emailRegex.test(value.trim())) {
      return "Please enter a valid email address";
    }

    return "";
  };

  // Password validation
  const validatePassword = (value) => {
    if (!value) {
      return "Password is required";
    }

    if (value.length < 8) {
      return "Password must contain at least 8 characters";
    }

    if (!/[A-Z]/.test(value)) {
      return "Include at least one uppercase letter";
    }

    if (!/[a-z]/.test(value)) {
      return "Include at least one lowercase letter";
    }

    if (!/[0-9]/.test(value)) {
      return "Include at least one number";
    }

    if (!/[^A-Za-z0-9\s]/.test(value)) {
      return "Include at least one special character";
    }

    return "";
  };

  // Confirm password validation
  const validateConfirmPassword = (value, newPassword) => {
    if (!value) {
      return "Confirm password is required";
    }

    if (value !== newPassword) {
      return "Passwords do not match";
    }

    return "";
  };

  // Handle email changes
  const handleChange = (e) => {
    if (isEmailVerified) return;

    const value = e.target.value;

    setEmail(value);
    setApiError("");

    if (touched) {
      setError(validateEmail(value));
    }
  };

  const handleBlur = () => {
    setTouched(true);
    setError(validateEmail(email));
  };

  // Handle password changes
  const handlePasswordChange = (e) => {
    const value = e.target.value;

    setPassword(value);
    setApiError("");

    setPasswordErrors((prev) => ({
      ...prev,
      password: validatePassword(value),
      confirmPassword: confirmPassword
        ? validateConfirmPassword(confirmPassword, value)
        : prev.confirmPassword,
    }));
  };

  // Handle confirm password changes
  const handleConfirmPasswordChange = (e) => {
    const value = e.target.value;

    setConfirmPassword(value);
    setApiError("");

    setPasswordErrors((prev) => ({
      ...prev,
      confirmPassword: validateConfirmPassword(value, password),
    }));
  };

  // STEP 1: Verify email
  const handleVerifyEmail = async (e) => {
    e.preventDefault();

    if (submittingRef.current || isEmailVerified) return;

    setTouched(true);
    setApiError("");

    const validationError = validateEmail(email);

    setError(validationError);

    if (validationError) {
      emailRef.current?.focus();
      return;
    }

    try {
      submittingRef.current = true;
      setLoading(true);

      const payload = {
        email: email.trim().toLowerCase(),
      };

      const response = await verifyEmailForPassword(payload);

      // Supports Axios response and direct JSON response
      const data = response?.data ?? response;

      if (data?.exists === true) {
        setEmail(data.email || payload.email);

        // Display password fields and disable email
        setIsEmailVerified(true);

        setApiError("");
        setError("");
      } else {
        setIsEmailVerified(false);

        setApiError(data?.message || "Email is not registered");
      }
    } catch (error) {
      setIsEmailVerified(false);

      setApiError(
        error.response?.data?.message ||
          "Unable to verify email. Please try again.",
      );
    } finally {
      submittingRef.current = false;
      setLoading(false);
    }
  };

  // STEP 2: Reset password
  const handleResetPassword = async (e) => {
    e.preventDefault();

    if (submittingRef.current || !isEmailVerified) return;

    setApiError("");

    const errors = {
      password: validatePassword(password),
      confirmPassword: validateConfirmPassword(confirmPassword, password),
    };

    setPasswordErrors(errors);

    if (errors.password || errors.confirmPassword) {
      return;
    }

    try {
      submittingRef.current = true;
      setLoading(true);

      const responce = await axios.put(
        "http://localhost:8081/api/forgotpassword",
        {
          password: password,
        },
      );

      setResetmessage(responce?.data?.message);
      // After a successful API response:
      setTimeout(() => {
        navigate("/login", { replace: true });
      }, 2000);

    } catch (error) {
      setApiError(
        error.response?.data?.message ||
          "Unable to reset password. Please try again.",
      );
    } finally {
      submittingRef.current = false;
      setLoading(false);
    }
  };

  const isValidEmail = email.trim() !== "" && !validateEmail(email);

  return (
    <div className="ve-page">
      <div className="ve-card">
        {/* StayEase Logo */}
        <div className="ve-logo">
          <FiHome className="ve-logo-icon" />

          <div>
            <h2>StayEase.</h2>
            <span>PG Management</span>
          </div>
        </div>

        {/* Email Illustration */}
        <div className="ve-illustration">
          <div className="ve-illustration-bg">
            <div className="ve-envelope">
              <div className="ve-letter">
                <span>@</span>
              </div>

              <div className="ve-envelope-front" />
            </div>

            <div className="ve-check-icon">
              <FiCheck />
            </div>

            <div className="ve-decoration">
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>

        {/* Dynamic Heading */}
        <div className="ve-heading">
          <h1>
            {isEmailVerified ? "Reset Your Password" : "Verify Your Email"}
          </h1>

          <p>
            {isEmailVerified
              ? "Enter your new password to continue."
              : "Enter your registered email address to continue."}
          </p>
        </div>

        {/* Dynamic Form Submission */}
        <form
          onSubmit={isEmailVerified ? handleResetPassword : handleVerifyEmail}
          noValidate
          className="ve-form"
        >
          {/* API Error */}
          {apiError && (
            <div className="ve-api-error" role="alert">
              <FiAlertCircle />
              <span>{apiError}</span>
            </div>
          )}

          {resetMessage && (
            <div className="ve-api-success" role="status">
              <FiCheck />
              <span>{resetMessage}</span>
            </div>
          )}
          {/* Email Input */}
          <div className="ve-field">
            <label htmlFor="verify-email">Email Address</label>

            <div
              className={`ve-input-wrapper ${
                error ? "ve-invalid" : touched && isValidEmail ? "ve-valid" : ""
              } ${isEmailVerified ? "ve-disabled" : ""}`}
            >
              <FiMail className="ve-input-icon" />

              <input
                ref={emailRef}
                id="verify-email"
                type="email"
                name="email"
                placeholder="Enter your email address"
                value={email}
                onChange={handleChange}
                onBlur={handleBlur}
                autoComplete="email"
                maxLength={254}
                disabled={loading || isEmailVerified}
                aria-invalid={!!error}
              />

              {touched && isValidEmail && <FiCheck className="ve-valid-icon" />}

              {error && <FiAlertCircle className="ve-error-icon" />}
            </div>

            {error && (
              <span className="ve-error-text" role="alert">
                {error}
              </span>
            )}

            {isEmailVerified && (
              <span className="ve-success-text" role="status">
                <FiCheck /> Email is registered
              </span>
            )}
          </div>

          {/* Show Password Fields Only After Email Check */}
          {isEmailVerified && (
            <div className="ve-password-section">
              {/* New Password */}
              <div className="ve-field">
                <label htmlFor="new-password">New Password</label>

                <div
                  className={`ve-input-wrapper ${
                    passwordErrors.password
                      ? "ve-invalid"
                      : password && !validatePassword(password)
                        ? "ve-valid"
                        : ""
                  }`}
                >
                  <FiLock className="ve-input-icon" />

                  <input
                    id="new-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter new password"
                    value={password}
                    onChange={handlePasswordChange}
                    autoComplete="new-password"
                    disabled={loading}
                    aria-invalid={!!passwordErrors.password}
                  />

                  <button
                    type="button"
                    className="ve-password-toggle"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    onClick={() => setShowPassword((prev) => !prev)}
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>

                {passwordErrors.password && (
                  <span className="ve-error-text" role="alert">
                    {passwordErrors.password}
                  </span>
                )}
              </div>

              {/* Confirm Password */}
              <div className="ve-field">
                <label htmlFor="confirm-password">Confirm Password</label>

                <div
                  className={`ve-input-wrapper ${
                    passwordErrors.confirmPassword
                      ? "ve-invalid"
                      : confirmPassword && confirmPassword === password
                        ? "ve-valid"
                        : ""
                  }`}
                >
                  <FiLock className="ve-input-icon" />

                  <input
                    id="confirm-password"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    value={confirmPassword}
                    onChange={handleConfirmPasswordChange}
                    autoComplete="new-password"
                    disabled={loading}
                    aria-invalid={!!passwordErrors.confirmPassword}
                  />

                  <button
                    type="button"
                    className="ve-password-toggle"
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                  >
                    {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>

                {passwordErrors.confirmPassword && (
                  <span className="ve-error-text" role="alert">
                    {passwordErrors.confirmPassword}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Dynamic Submit Button */}
          <button type="submit" className="ve-submit-btn" disabled={loading}>
            {loading ? (
              <>
                <span className="ve-spinner" />

                {isEmailVerified
                  ? "Resetting Password..."
                  : "Verifying Email..."}
              </>
            ) : (
              <>
                {isEmailVerified ? <FiLock /> : <FiSend />}

                {isEmailVerified ? "Reset Password" : "Verify Email"}
              </>
            )}
          </button>
        </form>

        {/* Back to Login */}
        <button
          type="button"
          className="ve-back-btn"
          onClick={() => navigate("/login")}
          disabled={loading}
        >
          <FiArrowLeft />
          Back to Login
        </button>
      </div>
    </div>
  );
}

export default VerifyEmail;
