// src/components/MapPage.js
import React from "react";
import { useNavigate } from "react-router-dom";
import { MapContainer, TileLayer, Polygon } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function MapPage() {
  const navigate = useNavigate();

  const zones = [
    [[13.04, 80.19], [13.045, 80.20], [13.05, 80.19]],
    [[13.03, 80.18], [13.035, 80.19], [13.04, 80.18]],
  ];

  return (
    <div style={{ height: "100vh", width: "100%" }}>
      {/* Back button */}
      <button
        onClick={() => navigate(-1)}   // navigate to previous page
        style={{
          margin: "10px",
          padding: "10px 15px",
          backgroundColor: "#f97316",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        ⬅ Back
      </button>

      <MapContainer
        center={[13.04, 80.19]}
        zoom={14}
        style={{ height: "90%", width: "100%" }}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {zones.map((zone, idx) => (
          <Polygon
            key={idx}
            positions={zone}
            pathOptions={{ color: idx % 2 ? "blue" : "red" }}
          />
        ))}
      </MapContainer>
    </div>
  );
}

export default MapPage;
