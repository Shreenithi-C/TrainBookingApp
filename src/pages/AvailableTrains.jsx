import React from "react";
import TrainCard from "../components/TrainCard";
import FooterNav from "../components/FooterNav";
import "../styles/availableTrains.scss";

const trains = [
  {
    name: "Mumbai Rajdhani",
    number: "12951",
    fromStation: "New Delhi",
    departureTime: "16:55",
    toStation: "Mumbai Central",
    arrivalTime: "08:10",
    duration: "--- 15h 15m ---",
    days: ["M","T","W","T","F","S","S"],
    fares: { "1A": "₹2625", "2A": "₹1565", "3A": "₹1065", "SL": "₹565" },
    rating: 4.5
  },
  {
    name: "LTT Superfast",
    number: "22121",
    fromStation: "New Delhi",
    departureTime: "20:10",
    toStation: "Mumbai LTT",
    arrivalTime: "11:30",
    duration: "--- 15h 20m ---",
    days: ["M","T","W","T","F","S","S"],
    fares: { "2S": "₹1450", "3A": "₹1060", "SL": "₹515" },
    rating: null
  },
  {
    name: "Duronto Express",
    number: "12259",
    fromStation: "New Delhi",
    departureTime: "22:45",
    toStation: "Mumbai Central",
    arrivalTime: "10:05",
    duration: "--- 11h 20m ---",
    days: ["M","T","W","T","F","S","S"],
    fares: { "1A": "₹3650", "2A": "₹2050", "3A": "₹1400" },
    rating: 4.7
  }
];

export default function AvailableTrains() {
  return (
    <div className="available-trains-page">
      <header className="journey-info">
        <h2>Available Trains</h2>
        <p>NDLS → BCT</p>
        <p>25 May 2024 | 1 Adult | All Classes</p>
      </header>

      <div className="train-list">
        {trains.map((train, idx) => (
          <TrainCard key={idx} train={train} />
        ))}
      </div>

      <FooterNav />
    </div>
  );
}
