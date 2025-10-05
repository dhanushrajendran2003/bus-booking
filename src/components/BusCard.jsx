import React from "react";
const BusCard = ({ bus, onSelect, children }) => {
  return (
    <div
      className="bus-card"
      style={{
        background: `linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${BusImage}) center/cover no-repeat`,
        color: "white",
      }}
    >
      <h3>{bus.name}</h3>
      <p>
        <strong>{bus.from}</strong> → <strong>{bus.to}</strong>
      </p>
      <p>
        Departure: <span style={{ fontWeight: "700" }}>{bus.departure}</span> | Arrival:{" "}
        <span style={{ fontWeight: "700" }}>{bus.arrival}</span>
      </p>
      <p>
        Price: <strong>₹{bus.price}</strong>
      </p>
      <div style={{ display: "flex", gap: "10px", margin: "10px 0" }}>
        <span
          style={{
            backgroundColor: bus.type === "AC" ? "#ff4d4d" : "#808080",
            padding: "4px 10px",
            borderRadius: "8px",
            fontSize: "0.8rem",
            fontWeight: "600",
          }}
        >
          {bus.type}
        </span>
        <span
          style={{
            backgroundColor: "#28a745",
            padding: "4px 10px",
            borderRadius: "8px",
            fontSize: "0.8rem",
            fontWeight: "600",
          }}
        >
          {bus.seatType}
        </span>
      </div>

      {/* Child elements like timing buttons */}
      {children}

      <button onClick={() => onSelect(bus)}>Book Now</button>
    </div>
  );
};

export default BusCard;
