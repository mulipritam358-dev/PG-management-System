import React, { useState } from "react";
import { FiMail, FiLock, FiEye, FiEyeOff } from "react-icons/fi";

import AuthLayout from "./AuthLayout";
import { validateLogin } from "./AuthValidations";
import { loginUser } from "../AuthServices/AuthService";
import { useNavigate } from "react-router-dom";

function Login() {
  const [values, setValues] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const navigate = useNavigate();

  const [touched, setTouched] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const [success, setSuccess] = useState("");

  const errors = validateLogin(values);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setValues((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setApiError("");
    setSuccess("");
  };

  const handleBlur = (e) => {
    setTouched((prev) => ({
      ...prev,
      [e.target.name]: true,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setTouched({
      email: true,
      password: true,
    });

    if (Object.keys(errors).length > 0) return;

    try {
      setLoading(true);
      setApiError("");
      setSuccess("");

      await loginUser({
        email: values.email.trim(),
        password: values.password,
        rememberMe: values.rememberMe,
      });

      setSuccess("Login successful!");

      // Add your navigation here.
      navigate("/");
    } catch (error) {
      setApiError(
        error.response?.data?.message ||
          error.message ||
          "Unable to login. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome Back 👋"
      subtitle="Login to access your PG account"
    >
      <form onSubmit={handleSubmit} noValidate>
        {apiError && (
          <div className="auth-alert" role="alert">
            {apiError}
          </div>
        )}

        {success && (
          <div className="auth-success" role="status">
            {success}
          </div>
        )}

        {/* Email */}
        <div className="auth-field">
          <div
            className={`auth-input ${
              touched.email && errors.email ? "invalid" : ""
            }`}
          >
            <FiMail className="input-icon" />

            <input
              type="email"
              name="email"
              placeholder="Email address"
              aria-label="Email address"
              aria-invalid={!!(touched.email && errors.email)}
              autoComplete="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          </div>

          {touched.email && errors.email && (
            <span className="error-text">{errors.email}</span>
          )}
        </div>

        {/* Password */}
        <div className="auth-field">
          <div
            className={`auth-input ${
              touched.password && errors.password ? "invalid" : ""
            }`}
          >
            <FiLock className="input-icon" />

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              aria-label="Password"
              aria-invalid={!!(touched.password && errors.password)}
              autoComplete="current-password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
            />

            <button
              type="button"
              className="password-toggle"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>

          {touched.password && errors.password && (
            <span className="error-text">{errors.password}</span>
          )}
        </div>

        <div className="auth-options">
          <label className="auth-checkbox">
            <input
              type="checkbox"
              name="rememberMe"
              checked={values.rememberMe}
              onChange={handleChange}
            />
            Remember me
          </label>

          <a href="/forgot-password">Forgot Password?</a>
        </div>

        <button type="submit" className="auth-submit-btn" disabled={loading}>
          {loading && <span className="auth-spinner" />}
          {loading ? "Logging in..." : "Log In"}
        </button>

        <div className="auth-switch">
          Don't have an account?
          <a href="/signup">Sign Up</a>
        </div>
      </form>
    </AuthLayout>
  );
}

export default Login;
