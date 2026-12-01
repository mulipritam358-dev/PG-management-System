import React from "react";
import SafetyCheckIcon from "@mui/icons-material/SafetyCheck";
import WifiIcon from "@mui/icons-material/Wifi";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import LocalLaundryServiceIcon from "@mui/icons-material/LocalLaundryService";
function Facilities() {
  return (
    <>
      {/* <h1>Facilities</h1> */}
      <div className="col-lg-3 facilities-Card">
        <div>
          <WifiIcon className="Facilities-icon" />
        </div>
        <div className="mt-2 mb-2">Free Wi-Fi</div>
      </div>

      <div className="col-lg-3 facilities-Card">
        <div>
          <RestaurantIcon className="Facilities-icon" />
        </div>
        <div className="mt-2 mb-2">Daily meals</div>
      </div>

      <div className="col-lg-3 facilities-Card">
        <div>
          <SafetyCheckIcon className="Facilities-icon" />
        </div>
        <div className="mt-2 mb-2">Safe living</div>
      </div>

      <div className="col-lg-3 facilities-Card">
        <div>
          <LocalLaundryServiceIcon className="Facilities-icon" />
        </div>
        <div className="mt-2 mb-2">Laundry</div>
      </div>
    </>
  );
}

export default Facilities;
