
import React from "react";
import { FiHome, FiMapPin, FiMail } from "react-icons/fi";
import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="stayease-footer">
      <div className="container-fluid">

        <div className="row">

          {/* Brand and Contact Information */}
          <div className="col-lg-6 col-md-6 col-12 mb-4">
            <div className="footer-logo">
              <FiHome className="footer-logo-icon" />
              <h3>StayEase.</h3>
            </div>

            <p className="footer-description">
              Affordable living, meaningful connections and
              comfortable spaces.
            </p>

            <div className="footer-contact">
              <FiMapPin className="footer-contact-icon" />
              <span>Pune, Maharashtra, India</span>
            </div>

            <div className="footer-contact">
              <FiMail className="footer-contact-icon" />
              <a href="mailto:hello@stayease.example">
                hello@stayease.example
              </a>
            </div>
          </div>

          {/* Explore Section */}
          <div className="col-lg-3 col-md-3 col-6 mb-4">
            <h5 className="footer-heading">Explore</h5>

            <ul className="footer-links">
              <li><a href="/">Home</a></li>
              <li><a href="/rooms">Rooms</a></li>
              <li><a href="/facilities">Facilities</a></li>
              <li><a href="/about">About Us</a></li>
            </ul>
          </div>

          {/* Support Section */}
          <div className="col-lg-3 col-md-3 col-6 mb-4">
            <h5 className="footer-heading">Support</h5>

            <ul className="footer-links">
              <li><a href="/help">Help Center</a></li>
              <li><a href="/contact">Contact Us</a></li>
              <li><a href="/booking-policy">Booking Policy</a></li>
              <li><a href="/faqs">FAQs</a></li>
            </ul>
          </div>

        </div>

        {/* Horizontal Divider */}
        <hr className="footer-divider" />

        {/* Copyright and Social Media */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            © {new Date().getFullYear()} StayEase.
          </p>

          <div className="footer-social-icons">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>

            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
            </a>

            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
            >
              <FaYoutube />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
