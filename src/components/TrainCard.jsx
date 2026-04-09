// // import React from "react";
// // import "../styles/trainCard.scss";

// // export default function TrainCard({ train }) {
// //   return (
// //     <div className="train-card">
// //       <h3>{train.number} {train.name}</h3>
// //       <p>{train.departure} → {train.arrival}</p>
// //       <p>{train.duration}</p>

// //       <div className="days">
// //         {train.days.map((day, idx) => (
// //           <span key={idx} className="day">{day}</span>
// //         ))}
// //       </div>

// //       <div className="fares">
// //         {Object.entries(train.fares).map(([cls, price]) => (
// //           <span key={cls}>{cls} {price}</span>
// //         ))}
// //       </div>

// //       {train.rating && <p>⭐ {train.rating}</p>}

// //       <button className="view-seats-btn">View Seats</button>
// //     </div>
// //   );
// // }

// import React from "react";
// import "../styles/trainCard.scss";

// export default function TrainCard({ train }) {
//   return (
//     <div className="train-card">
//       <h3>{train.number} {train.name}</h3>

//       <div className="train-route">
//         <div className="station">
//           <p className="station-name">{train.fromStation}</p>
//           <p className="station-time">{train.departureTime}</p>
//         </div>

//         <div className="duration">
//           <p>{train.duration}</p>
//         </div>

//         <div className="station">
//           <p className="station-name">{train.toStation}</p>
//           <p className="station-time">{train.arrivalTime}</p>
//         </div>
//       </div>

//       <div className="days">
//         {train.days.map((day, idx) => (
//           <span key={idx} className="day">{day}</span>
//         ))}
//       </div>

//       <div className="fares">
//         {Object.entries(train.fares).map(([cls, price]) => (
//           <span key={cls}>{cls} {price}</span>
//         ))}
//       </div>

//       {train.rating && <p className="rating">⭐ {train.rating}</p>}

//       <button className="view-seats-btn">View Seats</button>
//     </div>
//   );
// }
import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/trainCard.scss";

export default function TrainCard({ train }) {
  const navigate = useNavigate();

  return (
    <div className="train-card">
      <h3>{train.number} {train.name}</h3>

      <div className="train-route">
        <div className="station">
          <p className="station-name">{train.fromStation}</p>
          <p className="station-time">{train.departureTime}</p>
        </div>

        <div className="duration">
          <p>{train.duration}</p>
        </div>

        <div className="station">
          <p className="station-name">{train.toStation}</p>
          <p className="station-time">{train.arrivalTime}</p>
        </div>
      </div>

      <div className="days">
        {train.days.map((day, idx) => (
          <span key={idx} className="day">{day}</span>
        ))}
      </div>

      <div className="fares">
        {Object.entries(train.fares).map(([cls, price]) => (
          <span key={cls}>{cls} {price}</span>
        ))}
      </div>

      {train.rating && <p className="rating">⭐ {train.rating}</p>}

      {/* Navigate to Seat Selection page */}
      <button 
        className="view-seats-btn" 
        onClick={() => navigate("/seats")}
      >
        View Seats
      </button>
    </div>
  );
}
