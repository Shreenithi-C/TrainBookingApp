import React, { useState } from "react";
import { FaExchangeAlt, FaCalendarAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";   // import navigation hook
import "../styles/findTrainsCard.scss";

function FindTrainsCard() {
  const [formData, setFormData] = useState({
    from: "",
    to: "",
    date: "",
    class: "All Classes"
  });

  const navigate = useNavigate();  // initialize navigation

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSearch = () => {
    // later you can pass formData via state or query params
    navigate("/trains");
  };

  return (
    <div className="find-trains-card">
      <h2>Find Trains</h2>
      <div className="input-group">
        <input
          type="text"
          name="from"
          placeholder="From"
          value={formData.from}
          onChange={handleChange}
        />
        <FaExchangeAlt className="arrow-icon" />
        <input
          type="text"
          name="to"
          placeholder="To"
          value={formData.to}
          onChange={handleChange}
        />
      </div>
      <div className="input-group">
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
        />
        <FaCalendarAlt className="calendar-icon" />
      </div>
      <div className="input-group">
        <select name="class" value={formData.class} onChange={handleChange}>
          <option>All Classes</option>
          <option>First Class</option>
          <option>Second Class</option>
          <option>Sleeper</option>
        </select>
      </div>
      <button className="search-btn" onClick={handleSearch}>
        Search Trains
      </button>
    </div>
  );
}

export default FindTrainsCard;
