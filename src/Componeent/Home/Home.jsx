import React from "react";
import homePage from "../images/homePage.jpeg";
import RoomSearchCard from "./RoomSearchCard";
import ExploreRooms from "./ExploreRooms";
import Facilities from "./Facilities";
import Footer from "./Footer";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate()
  return (
    <>
      <div className="Home-background">
        <div className="container">
          {/* Hero Section */}
          <div className="row align-items-center">
            <div className="col-lg-6 col-md-6 col-sm-6 col-12 your-home-section">
              <p style={{ color: "#B11505" }}>YOUR HOME AWAY FROM HOME</p>

              <h3>Find a place where you belong.</h3>

              <p className="pg-desc">
                Discover comfortable, affordable and fully furnished spaces
                designed for your lifestyle.
              </p>

              <button
                type="button"
                className="btn explore-places-button"
                style={{ borderRadius: "10px" }}
              >
                Explore Places
              </button>
            </div>

            <div className="col-lg-6 col-md-6 col-sm-6 col-12">
              <img
                src={homePage}
                className="img-fluid homepage-image"
                alt="loading"
              />
            </div>
          </div>

          {/* Card Section */}
          <RoomSearchCard />
        </div>
      </div>

      {/* Upcoming Content */}
      <div className="container">
        <div className="row mt-5">
          <ExploreRooms />

          <hr />
          <div
            className="mt-2"
            style={{ display: "flex", justifyContent: "center" }}
          >
            <h1>More than just a room</h1>
          </div>
          <div
            className="mt-2"
            style={{ display: "flex", justifyContent: "space-around" }}
          >
            <Facilities />
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Home;
