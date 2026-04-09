import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AvailableTrains from "./pages/AvailableTrains";
import SeatSelection from "./pages/SeatSelection";  
import PassengerDetails from "./pages/PassengerDetails";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/trains" element={<AvailableTrains />} />
        <Route path="/seats" element={<SeatSelection />} />  
        <Route path="/passengers" element={<PassengerDetails />} />
        {/* placeholders for future pages */}
        <Route path="/bookings" element={<div>My Bookings Page</div>} />
        <Route path="/pnr" element={<div>PNR Status Page</div>} />
        <Route path="/profile" element={<div>Profile Page</div>} />
      </Routes>
    </Router>
  );
}

export default App;
