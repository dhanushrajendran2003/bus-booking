const seats = Array.from({ length: bookingDetails.selectedBus?.seatType === "Sleeper" ? 32 : 20 }, (_, i) => i + 1);

// Determine seat layout
const layout = bookingDetails.selectedBus?.seatType === "Sleeper" ? 4 : 2; // 2x2 for Sleeper, 2x1 for Seater

<div style={{ display: "grid", gridTemplateColumns: `repeat(${layout}, 50px)`, gap: "10px", justifyContent: "center" }}>
  {seats.map(seat => (
    <div
      key={seat}
      onClick={() => toggleSeat(seat)}
      style={{
        width: "50px",
        height: "50px",
        backgroundColor: selectedSeats.includes(seat) ? "green" : "#ccc",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        borderRadius: "5px",
        transition: "all 0.2s"
      }}
    >
      {seat}
    </div>
  ))}
</div>
