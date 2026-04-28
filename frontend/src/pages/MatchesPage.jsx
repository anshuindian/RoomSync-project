import React, { useEffect, useState } from "react";

export default function MatchesPage() {
  const [results, setResults] = useState([]);

  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  useEffect(() => {
    if (!currentUser) return;

    fetch(`http://localhost:8080/api/matches/${currentUser.email}`)
      .then((res) => res.json())
      .then((data) => {
        // transform backend data to match your UI
        const formatted = data.map((user) => ({
          email: user.email,
          match: user.match,
          insights: [], // (optional for now)
        }));

        setResults(formatted);
      })
      .catch((err) => {
        console.error("Match fetch error:", err);
        alert("Failed to load matches");
      });
  }, []);

  if (!currentUser) {
    return <h2>Please login first</h2>;
  }

  // 🎨 COLOR (same as yours)
  const getColor = (match) => {
    if (match >= 75) return "#2ecc71";
    if (match >= 50) return "#f39c12";
    return "#e74c3c";
  };

  return (
    <div style={container}>
      <h2 style={{ marginBottom: "30px" }}>Your Matches</h2>

      {results.length === 0 ? (
        <p>No matches found (other users haven’t filled questionnaire)</p>
      ) : (
        results.map((user, index) => (
          <div
            key={index}
            style={{
              ...card,
              border:
                index === 0
                  ? "2px solid #e63946"
                  : "1px solid #eee",
            }}
          >
            {index === 0 && <span style={badge}>⭐ Best Match</span>}

            <h3>{user.email.split("@")[0]}</h3>

            <p style={{ color: getColor(user.match), fontWeight: "bold" }}>
              {user.match}% Compatibility
            </p>

            <div style={{ marginTop: "10px" }}>
              {user.insights.map((item, i) => (
                <span key={i} style={chip}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

/* 🎨 STYLE (UNCHANGED) */

const container = {
  padding: "40px",
  maxWidth: "800px",
  margin: "auto",
};

const card = {
  background: "#fff",
  padding: "20px",
  borderRadius: "12px",
  marginBottom: "20px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
  transition: "0.3s",
};

const badge = {
  background: "#e63946",
  color: "#fff",
  padding: "4px 10px",
  borderRadius: "6px",
  fontSize: "12px",
  marginBottom: "10px",
  display: "inline-block",
};

const chip = {
  background: "#f1f1f1",
  padding: "6px 10px",
  borderRadius: "20px",
  marginRight: "8px",
  fontSize: "12px",
};