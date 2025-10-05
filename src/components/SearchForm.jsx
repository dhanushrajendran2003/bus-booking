import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { BookingContext } from "../context/BookingContext";

/** Floating Input Component */
const FloatingInput = ({ label, type = "text", value, onChange }) => (
  <div style={{ position: "relative", width: "200px" }}>
    <input
      id={label.toLowerCase()}
      type={type}
      value={value}
      onChange={onChange}
      required
      placeholder=" "
      style={{
        width: "100%",
        padding: "12px 10px",
        border: "2px solid #ccc",
        borderRadius: "8px",
        outline: "none",
        fontSize: "1rem",
        transition: "all 0.3s ease"
      }}
    />
    <label
      htmlFor={label.toLowerCase()}
      style={{
        position: "absolute",
        left: "12px",
        top: value ? "-8px" : "50%",
        transform: value ? "translateY(0)" : "translateY(-50%)",
        backgroundColor: "white",
        padding: "0 5px",
        color: value ? "#ff4d4d" : "#aaa",
        fontSize: value ? "0.75rem" : "0.9rem",
        pointerEvents: "none",
        transition: "0.3s ease all"
      }}
    >
      {label}
    </label>
  </div>
);

const SearchForm = () => {
  const { setBookingDetails } = useContext(BookingContext);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    setBookingDetails((prev) => ({ ...prev, from, to, date }));
    navigate("/buses");
  };

  return (
    <div style={{ padding: "20px" }}>
      {/* 🔹Search Form */}
      <form
        onSubmit={handleSearch}
        style={{
          display: "flex",
          gap: "15px",
          margin: "20px auto",
          flexWrap: "wrap",
          maxWidth: "800px",
          justifyContent: "center"
        }}
      >
        <FloatingInput label="From" value={from} onChange={(e) => setFrom(e.target.value)} />
        <FloatingInput label="To" value={to} onChange={(e) => setTo(e.target.value)} />
        <FloatingInput label="Date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />

        <button
          type="submit"
          style={{
            padding: "12px 20px",
            border: "none",
            borderRadius: "8px",
            backgroundColor: "#ff4d4d",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
            transition: "background-color 0.3s ease"
          }}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#e64444")}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#ff4d4d")}
        >
          Search Buses
        </button>
      </form>

      {/* 🔹Why Choose Us Section */}
      <section style={{ maxWidth: "1000px", margin: "40px auto", textAlign: "center" }}>
        <h2 style={{ fontSize: "1.8rem", marginBottom: "10px" }}>
          Why Choose Our Bus Ticket Booking?
        </h2>
        <p style={{ color: "#555", marginBottom: "30px", fontSize: "1rem" }}>
          We are India’s fastest growing online ticket booking platform, partnering with State Road Transport
          Corporations and private operators to cover thousands of routes across the country.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
            textAlign: "left"
          }}
        >
          <div style={{ background: "#f9f9f9", padding: "20px", borderRadius: "10px" }}>
            <span role="img" aria-label="routes" style={{ fontSize: "2rem" }}>🗺️</span>
            <h3>4,50,000+ Bus Routes</h3>
            <p style={{ color: "#555" }}>Offering unparalleled choices for your travel needs</p>
          </div>

          <div style={{ background: "#f9f9f9", padding: "20px", borderRadius: "10px" }}>
            <span role="img" aria-label="bus" style={{ fontSize: "2rem" }}>🚌</span>
            <h3>6200+ Bus Partners</h3>
            <p style={{ color: "#555" }}>Ranging from State RTCs to private partners</p>
          </div>

          <div style={{ background: "#fff4e5", padding: "20px", borderRadius: "10px" }}>
            <span role="img" aria-label="fast" style={{ fontSize: "2rem" }}>⚡</span>
            <h3>Fastest Bus Booking</h3>
            <p style={{ color: "#555" }}>Swift and seamless bus ticket booking experience</p>
          </div>

          <div style={{ background: "#f0f7ff", padding: "20px", borderRadius: "10px" }}>
            <span role="img" aria-label="support" style={{ fontSize: "2rem" }}>📞</span>
            <h3>24/7 Customer Support</h3>
            <p style={{ color: "#555" }}>Available for all your booking needs</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SearchForm;
