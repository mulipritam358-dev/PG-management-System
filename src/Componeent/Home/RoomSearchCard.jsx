
import React, { useState } from "react";

import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import BedOutlinedIcon from "@mui/icons-material/BedOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";

function RoomSearchCard() {
  const [location, setLocation] = useState("");
  const [roomType, setRoomType] = useState("");
  const [moveInDate, setMoveInDate] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();

    const searchData = {
      location,
      roomType,
      moveInDate,
    };

    console.log(searchData);
  };

  return (
    <div className="row mt-4 pb-4">
      <div className="col-12">
        <section className="card room-search-card">
          <div className="card-body">

            <form onSubmit={handleSearch}>
              <div className="row g-3">

                {/* Location */}
                <div className="col-12 col-sm-6">
                  <label
                    htmlFor="location"
                    className="search-label"
                  >
                    Location
                  </label>

                  <div className="search-input-group">
                    <LocationOnOutlinedIcon
                      className="search-field-icon"
                    />

                    <select
                      id="location"
                      className="search-input"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                    >
                      <option value="">Select location</option>
                      <option value="Hinjawadi">Hinjawadi</option>
                      <option value="Wakad">Wakad</option>
                      <option value="Kharadi">Kharadi</option>
                      <option value="Baner">Baner</option>
                      <option value="Hadapsar">Hadapsar</option>
                    </select>
                  </div>
                </div>

                {/* Accommodation */}
                <div className="col-12 col-sm-6">
                  <label
                    htmlFor="roomType"
                    className="search-label"
                  >
                    Accommodation
                  </label>

                  <div className="search-input-group">
                    <BedOutlinedIcon
                      className="search-field-icon"
                    />

                    <select
                      id="roomType"
                      className="search-input"
                      value={roomType}
                      onChange={(e) => setRoomType(e.target.value)}
                    >
                      <option value="">Room type</option>
                      <option value="single">Single Sharing</option>
                      <option value="double">Double Sharing</option>
                      <option value="triple">Triple Sharing</option>
                      <option value="four">Four Sharing</option>
                    </select>
                  </div>
                </div>

                {/* Move-in Date */}
                <div className="col-12 col-sm-6">
                  <label
                    htmlFor="moveInDate"
                    className="search-label"
                  >
                    Move-in date
                  </label>

                  <div className="search-input-group">
                    <CalendarTodayOutlinedIcon
                      className="search-field-icon"
                    />

                    <input
                      id="moveInDate"
                      type="date"
                      className="search-input date-input"
                      value={moveInDate}
                      onChange={(e) => setMoveInDate(e.target.value)}
                    />

                    {!moveInDate && (
                      <span className="date-placeholder">
                        Choose date
                      </span>
                    )}
                  </div>
                </div>

                {/* Find Rooms Button */}
                <div className="col-12 col-sm-6 d-flex">
                  <button
                    type="submit"
                    className="find-rooms-button"
                  >
                    <SearchOutlinedIcon />
                    <span>Find rooms</span>
                  </button>
                </div>

              </div>
            </form>

          </div>
        </section>
      </div>
    </div>
  );
}

export default RoomSearchCard;
