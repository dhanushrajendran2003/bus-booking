import React, { useContext } from "react";
import { BookingContext } from "../context/BookingContext";

const ConfirmationPage = () => {
  const { bookingDetails } = useContext(BookingContext);

  if (!bookingDetails.selectedBus) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>No booking found!</h2>
        <p>Please go back and select a bus first.</p>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "40px auto",
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
        background: "#fff",
        textAlign: "center",
      }}
    >
      <h2 style={{ color: "#ff4d4d", marginBottom: "20px" }}>
        🎉 Booking Confirmed!
      </h2>

      <p>
        <strong>Bus:</strong> {bookingDetails.selectedBus?.name}
      </p>
      <p>
        <strong>From:</strong> {bookingDetails.from}
      </p>
      <p>
        <strong>To:</strong> {bookingDetails.to}
      </p>
      <p>
        <strong>Date:</strong> {bookingDetails.date}
      </p>
      <p>
        <strong>Seats No:</strong>{" "}
        {bookingDetails.selectedSeats.length > 0
          ? bookingDetails.selectedSeats.join(", ")
          : "None"}
      </p>
      <p style={{ fontSize: "18px", fontWeight: "bold", color: "green" }}>
        💰 Total Price: ₹
        {bookingDetails.selectedSeats.length *
          (bookingDetails.selectedBus?.price || 0)}
      </p>

      <h3 style={{ marginTop: "30px", color: "#333" }}>
        ✅ Thank you for booking with us!
      </h3>
    </div>
  );
};

export default ConfirmationPage;
