import "./App.css";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router";
import Signup from "./Componeent/Auth/Signup";
import SignupState from "./Componeent/Auth/context/SignupState";
import Dummy from "./Componeent/Auth/context/Dummy";
import Home from "./Componeent/Home/Home";
import Navbar from "./Componeent/CommonComponent/Navbar";
import Room from "./Componeent/ExploreRooms/Rooms";
function App() {
  return (
    <>
      <Router>
    <Navbar />
        <SignupState>
          <Routes>
            <Route exact path="/" element={<Home />} />
            <Route exact path="/auth" element={<Signup />} />
            <Route exact path="/dummy" element={<Dummy />} />
            <Route exact path="/explore-rooms" element={<Room />} />

          </Routes>
          
        </SignupState>
      </Router>
    </>
  );
}

export default App;
