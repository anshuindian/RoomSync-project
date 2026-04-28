import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("currentUser"));
const isAdmin = user?.email === "admin@matchiq.com";
  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  return (
    <div style={nav}>
      <h2 style={{ color: "#2d6a4f" }}>RoomSync</h2>

      <div style={links}>
        <Link to="/" style={navBtn}>Home</Link>
{user ? (
  <>
    <Link to="/dashboard" style={navBtn}>Dashboard</Link>
    <Link to="/matches" style={navBtn}>Matches</Link>
    <Link to="/settings" style={navBtn}>Settings</Link>
    {isAdmin && <Link to="/admin" style={{ ...navBtn, background: "#1a3d2b" }}>Admin</Link>}
    <button onClick={handleLogout} style={logoutBtn}>Logout</button>
  </>
) : (
  <>
    <Link to="/login" style={navBtn}>Login</Link>
    <Link to="/signup" style={navBtn}>Signup</Link>
  </>
)}

      </div>
    </div>
  );
}

const nav = {
  display: "flex",
  justifyContent: "space-between",
  padding: "20px",
  background: "#fff",
  boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
};

const links = {
  display: "flex",
  gap: "20px",
  alignItems: "center",
};

const logoutBtn = {
  background: "#40916c",
  color: "#fff",
  border: "none",
  padding: "6px 12px",
  borderRadius: "6px",
  cursor: "pointer",
};
const navBtn = {
  background: "#40916c",
  color: "#fff",
  border: "none",
  padding: "6px 14px",
  borderRadius: "6px",
  cursor: "pointer",
  textDecoration: "none",
  fontSize: "14px",
};