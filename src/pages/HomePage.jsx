import React from "react";
import SearchForm from "../components/SearchForm";
import BusBanner1 from "../assets/1.jpg"; // Place your images in src/assets/
import BusBanner2 from "../assets/2.jpg";
import BusBanner3 from "../assets/3.jpg";

const HomePage = () => {
  const banners = [BusBanner1, BusBanner2, BusBanner3];

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      {/* Banner Images */}
      <div style={{ display: "flex", justifyContent: "center", gap: "15px", marginBottom: "30px", flexWrap: "wrap" }}>
        {banners.map((banner, index) => (
          <img
            key={index}
            src={banner}
            alt={`Bus Banner ${index + 1}`}
            style={{
              width: "300px",
              height: "200px",
              objectFit: "cover",
              borderRadius: "10px",
              boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
              transition: "transform 0.3s",
              cursor: "pointer"
            }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
          />
        ))}
      </div>

      {/* Page Heading */}
      <h2 style={{ color: "#ff4d4d", marginBottom: "20px" }}>Search for Buses</h2>

      {/* Search Form */}
      <SearchForm />
    </div>
  );
};

export default HomePage;
