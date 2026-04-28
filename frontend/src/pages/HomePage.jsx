import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./HomePage.css";

export default function HomePage() {
  const navigate = useNavigate();

  // 🔹 backend message state (no UI impact)
  const [msg, setMsg] = useState("");

  // 🔹 backend connection check
  useEffect(() => {
    fetch("http://localhost:8080/")
      .then(res => res.text())
      .then(data => setMsg(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="container">

      <section className="hero">
        <h1 className="logo">RoomSync</h1>

        <h2 className="headline">
          Stop Living with <span>Incompatible Roommates</span>
        </h2>

        <p className="subtext">
          Find your perfect roommate using smart matching based on lifestyle,
          habits, and preferences.
        </p>

        <button className="btn-primary" onClick={() => navigate("/login")}>
          Find Your Match
        </button>
      </section>

      <section className="section">
        <h2>Why Roommate Conflicts Happen</h2>

        <div className="grid">
          <div className="card">
            <h3>😴 Sleep Issues</h3>
            <p>Night owls vs early birds create constant disturbance.</p>
          </div>

          <div className="card">
            <h3>🧹 Cleanliness</h3>
            <p>Different hygiene habits lead to frustration.</p>
          </div>

          <div className="card">
            <h3>📚 Study Clash</h3>
            <p>Quiet vs noisy environment affects productivity.</p>
          </div>

          <div className="card">
            <h3>🎉 Lifestyle</h3>
            <p>Party vs peace creates major compatibility issues.</p>
          </div>
        </div>
      </section>

      <section className="section light">
        <h2>How RoomSync Works</h2>

        <div className="steps">
          <div className="step">
            <span>1</span>
            <p>Fill your lifestyle questionnaire</p>
          </div>

          <div className="step">
            <span>2</span>
            <p>Our algorithm analyzes your behavior</p>
          </div>

          <div className="step">
            <span>3</span>
            <p>Get compatibility matches</p>
          </div>

          <div className="step">
            <span>4</span>
            <p>Connect with your ideal roommate</p>
          </div>
        </div>
      </section>

      <section className="cta">
        <h2>Ready to Find Your Perfect Roommate?</h2>
        <button className="btn-primary" onClick={() => navigate("/questionnaire")}>
          Start Matching
        </button>
      </section>

      {/* 🔹 Tiny backend status (does NOT affect UI design) */}
      <div style={{
        position: "fixed",
        bottom: 10,
        right: 10,
        fontSize: "12px",
        color: "gray"
      }}>
        {msg}
      </div>

    </div>
  );
}