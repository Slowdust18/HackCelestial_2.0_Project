import React from "react";
import { useNavigate } from "react-router-dom";

function MainButtons({ isLoggedIn }) {
  const navigate = useNavigate();

  const buttonStyle = {
    margin: "10px",
    padding: "15px 25px",
    fontSize: "16px",
    fontWeight: "bold",
    color: "white",
    backgroundColor: "#e57f11ff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  };

  return (
    <div>
      <button
        style={{
          ...buttonStyle,
          opacity: isLoggedIn ? 1 : 0.5,
          cursor: isLoggedIn ? "pointer" : "not-allowed",
        }}
        disabled={!isLoggedIn}
        onClick={() => alert("Report Issue Clicked")}
      >
        Report Issue
      </button>
      <button style={buttonStyle} onClick={() => navigate("/complaint")}>
        Submit Complaint
       </button>


      <button style={buttonStyle} onClick={() => navigate("/login")}>
        User Login
      </button>

      <button style={buttonStyle} onClick={() => navigate("/map")}>
        View Map
      </button>
    </div>
  );
}

export default MainButtons;
