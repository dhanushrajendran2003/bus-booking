import React, { useContext, useState } from "react";
import { BookingContext } from "../context/BookingContext";
import { useNavigate } from "react-router-dom";

// Dummy bus data with type and seatType
const dummyBuses = [
  { id: 1, name: "Volvo Express", from: "City A", to: "City B", departure: "06:00", arrival: "10:00", price: 500, type: "AC", seatType: "Sleeper" },
  { id: 2, name: "SRS Travels", from: "City A", to: "City B", departure: "07:30", arrival: "11:30", price: 450, type: "Non-AC", seatType: "Seater" },
  { id: 3, name: "RedLine", from: "City A", to: "City B", departure: "08:00", arrival: "12:00", price: 550, type: "AC", seatType: "Seater" },
  { id: 4, name: "GreenBus", from: "City A", to: "City B", departure: "09:30", arrival: "13:30", price: 480, type: "Non-AC", seatType: "Sleeper" },
  { id: 5, name: "BlueLine", from: "City A", to: "City B", departure: "10:00", arrival: "14:00", price: 600, type: "AC", seatType: "Sleeper" },
  { id: 6, name: "Orange Travels", from: "City A", to: "City B", departure: "11:30", arrival: "15:30", price: 500, type: "Non-AC", seatType: "Seater" },
  { id: 7, name: "SilverLine", from: "City A", to: "City B", departure: "12:00", arrival: "16:00", price: 520, type: "AC", seatType: "Seater" },
  { id: 8, name: "City Express", from: "City A", to: "City B", departure: "13:00", arrival: "17:00", price: 470, type: "Non-AC", seatType: "Sleeper" },
  { id: 9, name: "Royal Travels", from: "City A", to: "City B", departure: "14:30", arrival: "18:30", price: 580, type: "AC", seatType: "Sleeper" },
  { id: 10, name: "StarLine", from: "City A", to: "City B", departure: "15:00", arrival: "19:00", price: 530, type: "AC", seatType: "Seater" },
  { id: 11, name: "Metro Travels", from: "City A", to: "City B", departure: "16:30", arrival: "20:30", price: 490, type: "Non-AC", seatType: "Seater" },
  { id: 12, name: "Express Line", from: "City A", to: "City B", departure: "17:00", arrival: "21:00", price: 610, type: "AC", seatType: "Sleeper" },
  { id: 13, name: "Sunrise Travels", from: "City A", to: "City B", departure: "18:30", arrival: "22:30", price: 540, type: "Non-AC", seatType: "Seater" },
  { id: 14, name: "Night Rider", from: "City A", to: "City B", departure: "20:00", arrival: "00:00", price: 700, type: "AC", seatType: "Sleeper" },
  { id: 15, name: "Morning Star", from: "City A", to: "City B", departure: "21:30", arrival: "01:30", price: 650, type: "AC", seatType: "Seater" },
];


const BusListPage = () => {
  const { setBookingDetails } = useContext(BookingContext);
  const [filterType, setFilterType] = useState("All");   // AC/Non-AC filter
  const [filterSeat, setFilterSeat] = useState("All");   // Sleeper/Seater filter
  const navigate = useNavigate();

  // Filter buses based on selected filters
  const filteredBuses = dummyBuses.filter(bus => {
    return (filterType === "All" || bus.type === filterType) &&
           (filterSeat === "All" || bus.seatType === filterSeat);
  });

  const handleSelectBus = (bus) => {
    setBookingDetails(prev => ({ ...prev, selectedBus: bus }));
    navigate("/seats");
  };

  return (
    <div style={{ maxWidth: "800px", margin: "20px auto", textAlign: "center" }}>
      <h2 style={{ color: "#ff4d4d", marginBottom: "20px" }}>Available Buses</h2>

      {/* Filters */}
      <div style={{ marginBottom: "20px" }}>
        <select value={filterType} onChange={e => setFilterType(e.target.value)} style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }}>
          <option value="All">All Types</option>
          <option value="AC">AC</option>
          <option value="Non-AC">Non-AC</option>
        </select>

        <select value={filterSeat} onChange={e => setFilterSeat(e.target.value)} style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ccc", marginLeft: "10px" }}>
          <option value="All">All Seats</option>
          <option value="Sleeper">Sleeper</option>
          <option value="Seater">Seater</option>
        </select>
      </div>

      {/* Bus Cards */}
      {filteredBuses.map(bus => (
        <div key={bus.id} style={{
          border: "1px solid #ccc",
          borderRadius: "10px",
          padding: "15px",
          marginBottom: "15px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
          transition: "transform 0.2s",
          cursor: "pointer"
        }} onClick={() => handleSelectBus(bus)}>
          <h3 style={{ color: "#ff4d4d" }}>{bus.name}</h3>
          <p>{bus.from} → {bus.to}</p>
          <p>Departure: {bus.departure} | Arrival: {bus.arrival}</p>
          <p>Type: {bus.type} | Seats: {bus.seatType}</p>
          <p>Price: ₹{bus.price}</p>
          <button style={{
            padding: "8px 15px",
            borderRadius: "5px",
            border: "none",
            backgroundColor: "#ff4d4d",
            color: "white",
            fontWeight: "600",
            cursor: "pointer",
            transition: "all 0.2s"
          }}>Select Seats</button>
        </div>
      ))}

      {filteredBuses.length === 0 && <p style={{ color: "#888" }}>No buses match your filters.</p>}
    </div>
  );
};

export default BusListPage;
