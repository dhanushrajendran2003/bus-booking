import React from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const linkBaseStyle = {
  margin: "0 10px",
  textDecoration: "none",
  fontWeight: 500,
  color: "white",
};

const linkActiveStyle = {
  textDecoration: "underline",
  fontWeight: 700,
  color: "#ffd700",
};

const Header = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // Hide header on login and signup pages
  if (location.pathname === "/login" || location.pathname === "/signup") {
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate("/login"); // Redirect immediately to login page after logout
  };

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 20px",
        backgroundColor: "#ff4d4d",
        color: "white",
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
      }}
    >
      <h1 style={{ fontSize: "1.5rem" }}>🚌🚍 Bus Booking</h1>

      <nav>
        <NavLink to="/" style={({ isActive }) => (isActive ? linkActiveStyle : linkBaseStyle)} end>
          🏠 Home
        </NavLink>

        {user ? (
          <>
            <NavLink to="/buses" style={({ isActive }) => (isActive ? linkActiveStyle : linkBaseStyle)}>
              🚌 Buses
            </NavLink>
            <NavLink to="/seats" style={({ isActive }) => (isActive ? linkActiveStyle : linkBaseStyle)}>
              💺 Seats
            </NavLink>
            <NavLink to="/confirmation" style={({ isActive }) => (isActive ? linkActiveStyle : linkBaseStyle)}>
              ✅ Confirmation
            </NavLink>
            <button
              onClick={handleLogout}
              style={{
                marginLeft: 20,
                background: "transparent",
                border: "1px solid white",
                color: "white",
                borderRadius: 5,
                padding: "5px 12px",
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <NavLink to="/signup" style={({ isActive }) => (isActive ? linkActiveStyle : linkBaseStyle)}>
              🔓 Sign Up
            </NavLink>
            <NavLink to="/login" style={({ isActive }) => (isActive ? linkActiveStyle : linkBaseStyle)}>
              🔐 Login
            </NavLink>
          </>
        )}
      </nav>
    </header>
  );
};

export default Header;
