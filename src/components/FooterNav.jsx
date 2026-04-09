import React from "react";
import { FaHome, FaTicketAlt, FaSearch, FaUser } from "react-icons/fa";
import { Link } from "react-router-dom";   // import Link
import "../styles/footerNav.scss";

function FooterNav() {
  return (
    <div className="footer-nav">
      <Link to="/" className="nav-item">
        <FaHome /> <span>Home</span>
      </Link>
      <Link to="/bookings" className="nav-item">
        <FaTicketAlt /> <span>My Bookings</span>
      </Link>
      <Link to="/pnr" className="nav-item">
        <FaSearch /> <span>PNR Status</span>
      </Link>
      <Link to="/profile" className="nav-item">
        <FaUser /> <span>Profile</span>
      </Link>
    </div>
  );
}

export default FooterNav;
