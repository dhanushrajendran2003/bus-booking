import React, { createContext, useState } from "react";

export const BookingContext = createContext();  // Named export

export const BookingProvider = ({ children }) => {
  const [bookingDetails, setBookingDetails] = useState({
    from: "",
    to: "",
    date: "",
    selectedBus: null,
    selectedSeats: [],
    passengerInfo: {},
  });

  return (
    <BookingContext.Provider value={{ bookingDetails, setBookingDetails }}>
      {children}
    </BookingContext.Provider>
  );
};
