
import React from "react";
import { FiHome } from "react-icons/fi";
// import "./Auth.css";

function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="auth-page">
      <div className="auth-container">

        <div className="auth-image-section">
          <div className="auth-image-content">
            <h2>
              Your Comfortable PG Stay,
              Managed with Ease.
            </h2>
            <div className="auth-underline" />
          </div>
        </div>

        <div className="auth-form-section">
          <div className="auth-logo">
            <FiHome />
            <div>
              <h2>StayEase.</h2>
              <span>PG Management</span>
            </div>
          </div>

          <div className="auth-heading">
            <h1>{title}</h1>
            <p>{subtitle}</p>
          </div>

          {children}
        </div>

      </div>
    </div>
  );
}

export default AuthLayout;
