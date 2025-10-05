import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 30px",
        backgroundColor: "#ff4d4d",
        color: "white",
        boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
      }}
    >
      {/* Logo / Brand */}
      <h1 style={{ fontSize: "22px", fontWeight: "bold" }}>🚌 BusBooking</h1>

      {/* Navigation Links */}
      <nav>
        <Link
          to="/"
          style={{
            margin: "0 15px",
            textDecoration: "none",
            color: "white",
            fontWeight: "600",
          }}
        >
          Home
        </Link>
        <Link
          to="/buslist"
          style={{
            margin: "0 15px",
            textDecoration: "none",
            color: "white",
            fontWeight: "600",
          }}
        >
          Buses
        </Link>
        <Link
          to="/about"
          style={{
            margin: "0 15px",
            textDecoration: "none",
            color: "white",
            fontWeight: "600",
          }}
        >
          About
        </Link>
        <Link
          to="/contact"
          style={{
            margin: "0 15px",
            textDecoration: "none",
            color: "white",
            fontWeight: "600",
          }}
        >
          Contact
        </Link>
      </nav>
    </header>
  );
};

export default Navbar;
