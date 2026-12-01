import React from "react";
import privaterooms from "../images/private-room.jpeg";
import sharedRooms from "../images/shared-room.jpeg";
import tripleShare from "../images/triple-sharing-budget-room.jpeg";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";

function ExploreRooms() {
  return (
    <>
      <div className="col-lg-4">
        <section class="card" style={{ border: "none" }}>
          <img
            src={privaterooms}
            class="card-img-top rooms-images"
            alt="..."
            style={{ borderRadius: "20px" }}
          />
          <div class="card-bod">
            <h4 class="card-title">Private Rooms</h4>
            <p class="card-text">
              Single Occupency
              <p className="room-price">
                <CurrencyRupeeIcon /> 12,000 / mo
              </p>
            </p>
          </div>
        </section>
      </div>
      <div className="col-lg-4">
        <section class="card" style={{ border: "none" }}>
          <img
            src={sharedRooms}
            class="card-img-top rooms-images"
            alt="Shared Rooms Loading...."
            style={{ borderRadius: "20px" }}
          />
          <div class="card-bod">
            <h4 class="card-title">Shared Room</h4>
            <p class="card-text">
              Double Occupency
              <p className="room-price">
                <CurrencyRupeeIcon /> 8,000 / mo
              </p>
            </p>
          </div>
        </section>
      </div>{" "}
      <div className="col-lg-4">
        <section class="card" style={{ border: "none" }}>
          <img
            src={tripleShare}
            class="card-img-top rooms-images"
            alt="Budget Rooms Loading...."
            style={{ borderRadius: "20px" }}
          />
          <div class="card-bod">
            <h4 class="card-title">Budget Rooms</h4>
            <p class="card-text">
              Triple Occupency
              <p className="room-price">
                <CurrencyRupeeIcon /> 6,000 / mo
              </p>
            </p>
          </div>
        </section>
      </div>
    </>
  );
}

export default ExploreRooms;
