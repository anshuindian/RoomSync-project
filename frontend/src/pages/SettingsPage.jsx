import React from "react";
import { useNavigate } from "react-router-dom";

export default function SettingsPage() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("currentUser"));

  const logout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  return (
    <div style={{ padding: "40px" }}>
      <div className="card-ui" style={{ maxWidth: "400px", margin: "auto" }}>
        <h2>Settings ⚙️</h2>

        <p><b>Email:</b> {user?.email}</p>

        <button className="btn-main" onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
}