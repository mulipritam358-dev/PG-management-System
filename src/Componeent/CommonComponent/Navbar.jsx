import React, { useState } from "react";
import HomeFilledIcon from "@mui/icons-material/HomeFilled";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleToggle = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <nav
      className="navbar navbar-expand-lg bg-light"
      style={{ backgroundColor: "#FEFEFE", position: "fixed", zIndex: "100", width: "100vw", top: "0px"}}
    >
      <div className="container-fluid">
        <HomeFilledIcon style={{ color: "#D33D13" }} />
        <a className="navbar-brand" href="/" style={{ color: "#D33D13" }}>
          VIDARBHA LUXRIOUS PG
        </a>

        <button
          className="navbar-toggler"
          type="button"
          onClick={handleToggle}
          aria-controls="navbarNav"
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}
          id="navbarNav"
          style={{ marginRight: "30px" }}
        >
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <a className="nav-link active" href="#">
                Home
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="/explore-rooms">
                Rooms
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">
                Pricing
              </a>
            </li>

            <button
              type="button"
              onClick={() => {
                navigate("/signup");
              }}
              className="btn navbar-signup-btn"
            >
              Signup
            </button>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;