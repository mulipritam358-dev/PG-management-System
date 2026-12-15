import React, { useState } from "react";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import { useSelector } from "react-redux";

function SelectRooms() {

  const roomData = useSelector((state) => state.yourRoom ?? []);

  console.log("RoomsDate in selectRooms", roomData)
  const [roomsCred, setRoomsCred] = useState({
    availablefor: "",
    roomType: ""
  });

  const onChange = (e) => {
    const { name, value } = e.target;

    console.log(e.target.value, e.target.name)
    setRoomsCred((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleReset = () => {
    setRoomsCred({
      availablefor: "",
      roomType: ""
    });
  };

  return (
    <div className="card" style={{position: "relative", bottom: "40px", borderRadius: "20px"}}>
      <div className="card-body">
        <div className="d-flex align-items-end gap-3">

          {/* Available For */}
          <div className="flex-fill">
            <label className="form-label">Available For</label>
            <select
              className="form-select"
              style={{ borderRadius: "20px" }}
              name="availablefor"
              value={roomsCred.availablefor}
              onChange={onChange}
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          {/* Room Type */}
          <div className="flex-fill">
            <label className="form-label">Room Type</label>
            <select
              className="form-select"
              style={{ borderRadius: "20px" }}
              name="roomType"
              value={roomsCred.roomType}
              onChange={onChange}
            >
              <option value="">Select Room Type</option>
              <option value="Single">Single Sharing</option>
              <option value="Double">Double Sharing</option>
              <option value="Triple">Triple Sharing</option>
              <option value="1RK">1RK with Hall</option>
            </select>
          </div>

          {/* Reset Button */}
          <button
            className="btn btn-primary reset-btn"
            onClick={handleReset}
          >
            <RestartAltIcon /> Reset
          </button>

        </div>
      </div>
    </div>
  );
}

export default SelectRooms;