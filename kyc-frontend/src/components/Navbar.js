import React from "react";
import { Link } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <div className="navbar">
      <h2>KYC Management</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/add-kyc">Add KYC</Link>
        <Link to="/kyc-list">KYC List</Link>
      </div>
    </div>
  );
}

export default Navbar;
