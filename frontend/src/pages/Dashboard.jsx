import React from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  return (
    <div style={container}>
      <h1 style={title}>
        Welcome back, {currentUser?.email} ✨
      </h1>

      <div style={grid}>
        {/* Profile */}
        <div style={card} onClick={() => navigate("/settings")}>
          <h3>👤 Profile</h3>
          <p>{currentUser?.email}</p>
        </div>

        {/* Questionnaire */}
        <div style={card} onClick={() => navigate("/questionnaire")}>
          <h3>📝 Questionnaire</h3>
          <p>Update your preferences</p>
        </div>

        {/* Matches */}
        <div style={card} onClick={() => navigate("/matches")}>
          <h3>✨ Matches</h3>
          <p>See your matches</p>
        </div>

        {/* Settings */}
        <div style={card} onClick={() => navigate("/settings")}>
          <h3>⚙️ Settings</h3>
          <p>Manage account</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- STYLES ---------- */

const container = {
  padding: "40px",
};

const title = {
  marginBottom: "30px",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: "20px",
};

const card = {
  background: "#ffffff",
  padding: "20px",
  borderRadius: "16px",
  boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
  cursor: "pointer",
  transition: "0.3s",
};

/* Hover effect */
card[":hover"] = {
  transform: "scale(1.03)",
};