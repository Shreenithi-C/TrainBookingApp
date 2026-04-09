import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../styles/passengerDetails.scss";

export default function PassengerDetails() {
  const navigate = useNavigate();
  const location = useLocation();
  const { train, seats, totalFare } = location.state || {};

  const [passengers, setPassengers] = useState(
    seats ? seats.map((seat, idx) => ({
      name: "",
      age: "",
      gender: "",
      berth: "",
      seat: seat,
    })) : []
  );

  const [contact, setContact] = useState({ phone: "", email: "" });

  const handlePassengerChange = (index, field, value) => {
    const updated = [...passengers];
    updated[index][field] = value;
    setPassengers(updated);
  };

  return (
    <div className="passenger-page">
      <div className="top-bar">
        <span className="back-arrow" onClick={() => navigate(-1)}>←</span>
        <h2>Passenger Details</h2>
      </div>

      {/* Train info card */}
      <div className="train-card">
        <h3>{train?.number} - {train?.name}</h3>
        <p>{train?.departure} → {train?.arrival}</p>
        <p>{train?.date} | {train?.class}</p>
        <p>Seats: {seats?.join(", ")}</p>
      </div>

      {/* Passenger forms */}
      {passengers.map((p, idx) => (
        <div key={idx} className="passenger-form">
          <h4>Passenger {idx + 1}</h4>
          <input
            type="text"
            placeholder="Full Name"
            value={p.name}
            onChange={(e) => handlePassengerChange(idx, "name", e.target.value)}
          />
          <input
            type="number"
            placeholder="Age"
            value={p.age}
            onChange={(e) => handlePassengerChange(idx, "age", e.target.value)}
          />
          <select
            value={p.gender}
            onChange={(e) => handlePassengerChange(idx, "gender", e.target.value)}
          >
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
          <select
            value={p.berth}
            onChange={(e) => handlePassengerChange(idx, "berth", e.target.value)}
          >
            <option value="">Berth Preference</option>
            <option>Lower</option>
            <option>Middle</option>
            <option>Upper</option>
            <option>Side Lower</option>
            <option>Side Upper</option>
            <option>No Preference</option>
          </select>
        </div>
      ))}

      {/* Contact details */}
      <div className="contact-form">
        <h4>Contact Details</h4>
        <input
          type="text"
          placeholder="Phone Number"
          value={contact.phone}
          onChange={(e) => setContact({ ...contact, phone: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          value={contact.email}
          onChange={(e) => setContact({ ...contact, email: e.target.value })}
        />
      </div>

      {/* Fare summary + Proceed button in same card */}
      <div className="fare-card">
        <div className="fare-summary">
          <p>{seats?.length} {seats?.length === 1 ? "Seat" : "Seats"}</p>
          <p>Total Amount: ₹{totalFare}</p>
        </div>
        <button className="proceed-btn">Proceed to Pay</button>
      </div>
    </div>
  );
}
