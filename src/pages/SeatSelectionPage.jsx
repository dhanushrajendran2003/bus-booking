import React, { useState, useContext } from "react";
import { BookingContext } from "../context/BookingContext";
import { useNavigate } from "react-router-dom";

const SeatSelector = () => {
  const { bookingDetails, setBookingDetails } = useContext(BookingContext);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const navigate = useNavigate();

  if (!bookingDetails.selectedBus) {
    return <p style={{ textAlign: "center", marginTop: "50px" }}>No bus selected. Please go back and select a bus.</p>;
  }

  // Determine layout: Sleeper/AC bus → 2x2; Seater/Non-AC → 2x1
  const layoutCols = bookingDetails.selectedBus.seatType === "Sleeper" ? 2 : 1; // per side
  const totalRows = bookingDetails.selectedBus.seatType === "Sleeper" ? 8 : 10;
  const seats = Array.from({ length: totalRows }, (_, rowIndex) => {
    return Array.from({ length: layoutCols * 2 }, (_, colIndex) => {
      // skip middle aisle if 2x2
      if (layoutCols === 2 && colIndex === 2) return null;
      return rowIndex * layoutCols * 2 + colIndex + 1;
    });
  });

  const toggleSeat = (seat) => {
    if (!seat) return;
    setSelectedSeats(prev =>
      prev.includes(seat) ? prev.filter(s => s !== seat) : [...prev, seat]
    );
  };

  const handleConfirm = () => {
    if (selectedSeats.length === 0) {
      alert("Please select at least one seat.");
      return;
    }
    setBookingDetails(prev => ({ ...prev, selectedSeats }));
    navigate("/confirmation");
  };

  return (
    <div style={{ textAlign: "center", margin: "20px" }}>
      <h2 style={{ color: "#ff4d4d", marginBottom: "20px" }}>
        Select Seats for {bookingDetails.selectedBus.name} ({bookingDetails.selectedBus.seatType})
      </h2>

      <div style={{ display: "inline-block" }}>
        {seats.map((row, rowIndex) => (
          <div key={rowIndex} style={{ display: "flex", justifyContent: "center", marginBottom: "10px" }}>
            {row.map((seat, seatIndex) => {
              if (seat === null) return <div key={seatIndex} style={{ width: "20px" }} />; // aisle
              const isSelected = selectedSeats.includes(seat);
              return (
                <div
                  key={seatIndex}
                  onClick={() => toggleSeat(seat)}
                  style={{
                    width: "40px",
                    height: "40px",
                    margin: "0 5px",
                    backgroundColor: isSelected ? "#28a745" : "#ccc",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    borderRadius: "5px",
                    fontWeight: "bold",
                    transition: "all 0.2s",
                  }}
                >
                  {seat}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <button
        onClick={handleConfirm}
        style={{
          padding: "12px 25px",
          borderRadius: "8px",
          border: "none",
          backgroundColor: "#ff4d4d",
          color: "white",
          fontWeight: "600",
          cursor: "pointer",
          transition: "all 0.2s",
          marginTop: "20px"
        }}
      >
        Confirm Seats
      </button>
    </div>
  );
};

export default SeatSelector;
