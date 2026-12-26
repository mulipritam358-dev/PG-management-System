import "./App.css";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./Componeent/Home/Home";
import Navbar from "./Componeent/CommonComponent/Navbar";
import Room from "./Componeent/ExploreRooms/Rooms";
import Signup from "./Componeent/Authentication/Signup";
import Login from "./Componeent/Authentication/Login";
import VerifyEmail from "./Componeent/Authentication/VerifyEmail";
import SetNewPassword from "./Componeent/Authentication/SetNewPassword"
function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="*" element={<Home />} />
        <Route exact path="/" element={<Home />} />
        <Route exact path="/signup" element={<Signup />} />
        <Route exact path="/login" element={<Login />} />
        <Route exact path="/explore-rooms" element={<Room />} />
               <Route path="/forgot-password">
          <Route index element={<VerifyEmail />} />
          <Route path="reset-password" element={<SetNewPassword />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
