import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/seatSelection.scss";

export default function SeatSelection() {
  const navigate = useNavigate();
  const [selectedCoach, setSelectedCoach] = useState("A1");
  const [selectedSeats, setSelectedSeats] = useState([]);

  const coaches = ["A1", "A2", "A3", "B1", "B2"];
  const seatLayout = Array.from({ length: 40 }, (_, i) => i + 1); // demo seats

  const toggleSeat = (seat) => {
    setSelectedSeats((prev) =>
      prev.includes(seat) ? prev.filter((s) => s !== seat) : [...prev, seat]
    );
  };

  const farePerSeat = 1865; // example fare
  const totalFare = selectedSeats.length * farePerSeat;

  return (
    <div className="seat-selection-page">
      {/* Top bar */}
      <div className="top-bar">
        <span className="back-arrow" onClick={() => navigate(-1)}>←</span>
        <h2>Seat Selection</h2>
      </div>

      {/* Train info card */}
      <div className="train-card">
        <h3>12951 Mumbai Rajdhani</h3>
        <p>New Delhi 16:55 → Mumbai Central 08:10</p>
        <p>25 May 2024 | 2A Class</p>
      </div>

      {/* Coach selector */}
      <div className="coach-tabs">
        {coaches.map((coach) => (
          <button
            key={coach}
            className={coach === selectedCoach ? "active" : ""}
            onClick={() => setSelectedCoach(coach)}
          >
            {coach}
          </button>
        ))}
      </div>

      {/* Seat grid */}
      <div className="seat-grid">
        {seatLayout.map((seat) => (
          <div
            key={seat}
            className={`seat ${selectedSeats.includes(seat) ? "selected" : "available"}`}
            onClick={() => toggleSeat(seat)}
          >
            {seat}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="legend">
        <span className="available">Available</span>
        <span className="selected">Selected</span>
        <span className="booked">Booked</span>
      </div>

      {/* Selected seats card */}
        {selectedSeats.length > 0 && (
        <div className="selected-card">
            <div className="selected-list">
            <p>{selectedCoach} - {selectedSeats.join(", ")}</p>
            </div>
            <div className="selected-summary">
                <p>
                    {selectedSeats.length} {selectedSeats.length === 1 ? "Seat" : "Seats"}
                </p>
                <p>Fare: ₹{totalFare}</p>
            </div>
        </div>
      )}


      {/* Continue button */}
      <button 
        className="continue-btn"
        onClick={() => navigate("/passengers", {
            state: {
            train: {
                number: "12951",
                name: "Mumbai Rajdhani",
                departure: "16:55 (NDLS)",
                arrival: "08:10 (BCT)",
                date: "25 May 2024",
                class: "2A"
            },
            seats: selectedSeats.map(seat => `${selectedCoach}-${seat}`),
            totalFare
            }
        })}
        >
        Continue
    </button>

    </div>
  );
}


