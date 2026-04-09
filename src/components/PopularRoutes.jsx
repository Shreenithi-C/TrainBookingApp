import React from "react";
import "../styles/popularRoutes.scss";

function PopularRoutes() {
  const routes = [
    "Delhi ⇄ Mumbai",
    "Delhi ⇄ Kolkata",
    "Bangalore ⇄ Chennai",
    "Mumbai ⇄ Pune"
  ];

  return (
    <div className="popular-routes">
      <h2>Popular Routes</h2>
      <div className="routes-grid">
        {routes.map((route, idx) => (
          <div key={idx} className="route-box">{route}</div>
        ))}
      </div>
    </div>
  );
}

export default PopularRoutes;
