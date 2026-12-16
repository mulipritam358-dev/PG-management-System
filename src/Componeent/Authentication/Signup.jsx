
import React, { useState } from "react";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiLock,
  FiEye,
  FiEyeOff,
  FiCheckCircle
} from "react-icons/fi";

import AuthLayout from "./AuthLayout";
import {
  validateSignup,
  getPasswordStrength
} from "./AuthValidations";

import { signupUser } from "../AuthServices/AuthService";
// import { useNavigate } from "react-router";
import { useNavigate } from "react-router-dom";

function Signup() {

  // const navigate = useNavigate()
  const [values, setValues] = useState({
    fullName: "",
    email: "",
    mobileNumber: "",
    password: "",
    confirmPassword: "",
    terms: false
  });


  const [touched, setTouched] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate()
  const errors = validateSignup(values);
  const strength = getPasswordStrength(values.password);

  const strengthLabel =
    strength <= 2 ? "Weak" :
    strength <= 4 ? "Medium" : "Strong";

  const strengthColor =
    strength <= 2 ? "#dc2626" :
    strength <= 4 ? "#f59e0b" : "#16a34a";

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setValues((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));

    setApiError("");
    setSuccess("");
  };

  const handleBlur = (e) => {
    setTouched((prev) => ({
      ...prev,
      [e.target.name]: true
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setTouched({
      fullName: true,
      email: true,
      mobileNumber: true,
      password: true,
      confirmPassword: true,
      terms: true
    });

    if (Object.keys(errors).length > 0) return;

    try {
      setLoading(true);
      setApiError("");
      setSuccess("");

      await signupUser({
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        mobileNumber: values.mobileNumber,
        password: values.password
      });

      setSuccess("Account created successfully!");

      // Add your navigation here.
      navigate("/login");

    } catch (error) {
      setApiError(
        error.response?.data?.message ||
        error.message ||
        "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    {
      name: "fullName",
      placeholder: "Full Name",
      type: "text",
      icon: FiUser,
      autoComplete: "name"
    },
    {
      name: "email",
      placeholder: "Email Address",
      type: "email",
      icon: FiMail,
      autoComplete: "email"
    },
    {
      name: "mobileNumber",
      placeholder: "Contact Number",
      type: "tel",
      icon: FiPhone,
      autoComplete: "tel-national"
    },
    {
      name: "password",
      placeholder: "Password",
      type: showPassword ? "text" : "password",
      icon: FiLock,
      autoComplete: "new-password",
      visible: showPassword,
      toggle: () => setShowPassword((prev) => !prev)
    },
    {
      name: "confirmPassword",
      placeholder: "Confirm Password",
      type: showConfirmPassword ? "text" : "password",
      icon: FiLock,
      autoComplete: "new-password",
      visible: showConfirmPassword,
      toggle: () => setShowConfirmPassword((prev) => !prev)
    }
  ];

  return (
    <AuthLayout
      title="Create Your Account"
      subtitle="Join our PG and manage your stay easily"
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

        {fields.map((field) => {
          const Icon = field.icon;

          const hasError =
            touched[field.name] && errors[field.name];

          const isValid =
            touched[field.name] &&
            values[field.name] &&
            !errors[field.name];

          return (
            <div className="auth-field" key={field.name}>

              <div className={`auth-input ${
                hasError ? "invalid" : isValid ? "valid" : ""
              }`}>

                <Icon className="input-icon" />

                <input
                  type={field.type}
                  name={field.name}
                  placeholder={field.placeholder}
                  aria-label={field.placeholder}
                  aria-invalid={!!hasError}
                  autoComplete={field.autoComplete}
                  value={values[field.name]}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  maxLength={
                    field.name === "mobileNumber"
                      ? 10
                      : undefined
                  }
                />

                {field.toggle ? (
                  <button
                    type="button"
                    className="password-toggle"
                    aria-label={
                      field.visible ? "Hide password" : "Show password"
                    }
                    onClick={field.toggle}
                  >
                    {field.visible ? <FiEyeOff /> : <FiEye />}
                  </button>
                ) : isValid ? (
                  <FiCheckCircle className="valid-icon" />
                ) : null}

              </div>

              {hasError && (
                <span className="error-text">
                  {errors[field.name]}
                </span>
              )}

              {/* Password Strength Indicator */}
              {field.name === "password" && values.password && (
                <div className="password-strength">

                  <div className="strength-bars">
                    {[1, 2, 3, 4, 5].map((level) => (
                      <span
                        key={level}
                        style={{
                          backgroundColor:
                            level <= strength
                              ? strengthColor
                              : "#e5e7eb"
                        }}
                      />
                    ))}
                  </div>

                  <small style={{ color: strengthColor }}>
                    Password strength: {strengthLabel}
                  </small>

                </div>
              )}

            </div>
          );
        })}

        <div className="auth-field">
          <label className="auth-checkbox">
            <input
              type="checkbox"
              name="terms"
              checked={values.terms}
              onChange={handleChange}
              onBlur={handleBlur}
            />

            <span>
              I agree to the{" "}
              <a href="/terms">Terms & Conditions</a>
            </span>
          </label>

          {touched.terms && errors.terms && (
            <span className="error-text">
              {errors.terms}
            </span>
          )}
        </div>

        <button
          type="submit"
          className="auth-submit-btn"
          disabled={loading}
        >
          {loading && <span className="auth-spinner" />}
          {loading ? "Creating account..." : "Sign Up"}
        </button>

        <div className="auth-switch">
          Already have an account?
          <a href="/login">Log In</a>
        </div>

      </form>
    </AuthLayout>
  );
}

export default Signup;
