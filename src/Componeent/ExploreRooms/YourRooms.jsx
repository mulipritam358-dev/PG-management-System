import React, { useEffect } from "react";
import { fetchAllRooms } from "./helper";
import single from "../images/private-room.jpeg";
import bouble from "../images/shared-room.jpeg";
import triple from "../images/triple-sharing-budget-room.jpeg";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import StairsIcon from "@mui/icons-material/Stairs";
import SingleBedIcon from "@mui/icons-material/SingleBed";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import { useDispatch, useSelector } from "react-redux";

function YourRooms() {
  const roomData = useSelector((state) => state.yourRoom?.rooms ?? []);
  const dispatch = useDispatch();

  console.log("roomData in yourRooms", roomData)
  useEffect(() => {
    fetchAllRooms(dispatch);
  }, [dispatch]);

  return (
    <div className="row">
        {roomData.map((roomdetails) => {
          return (
            <div className="col-lg-4 mb-4" key={roomdetails._id}>
              <div className="card room-card">
                <div className="card-body room-card-body">

                  {roomdetails?.sharingType === "Single" ? (
                    <img
                      src={single}
                      className="room-card-image"
                      alt="Single Room"
                    />
                  ) : null}

                  {roomdetails?.sharingType === "Double" ? (
                    <img
                      src={bouble}
                      className="room-card-image"
                      alt="Double Room"
                    />
                  ) : null}

                  {roomdetails?.sharingType === "Triple" ? (
                    <img
                      src={triple}
                      className="room-card-image"
                      alt="Triple Room"
                    />
                  ) : null}

                  <div className="room-description">

                    <div className="reset-btn room-number-div">
                      {roomdetails?.sharingType}
                    </div>

                    <small className="fg-3 room-info">
                      <StairsIcon className="icon-style" />
                      {roomdetails?.floorNumber} Floor
                    </small>

                    <small className="fg-3 room-info">
                      <SingleBedIcon className="icon-style" />
                      Total Bed: {roomdetails?.totalCapacity}
                    </small>

                    <small className="fg-3 room-info">
                      <SingleBedIcon className="icon-style" />
                      <span className="vacant-bed">
                        Vacant Bed: {roomdetails?.vacantBeds}
                      </span>
                    </small>

                    <small className="fg-3 room-info room-rent">
                      <CurrencyRupeeIcon className="icon-style" />
                      <span className="vacant-bed">
                        Rent per bed: {roomdetails?.rent}
                      </span>
                    </small>

                    <button className="select-bed-button">
                      Select Bed <ArrowForwardIcon />
                    </button>

                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
  );
}

export default YourRooms;