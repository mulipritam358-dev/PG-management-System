import React from "react";
import SelectRooms from "./SelectRooms";
import YourRooms from "./YourRooms";

function Rooms() {
  return (
    <>
      <div className="rooms-banner">
        <section className="room-section-heading">
          <h1>Explore Rooms</h1>
          <p>Find and select vacant bed in our PG</p>
        </section>
      </div>

      <div className="container">
        <SelectRooms />

        <YourRooms />
      </div>
    </>
  );
}

export default Rooms;
