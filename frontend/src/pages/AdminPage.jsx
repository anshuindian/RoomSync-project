import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API = "http://localhost:8080/api/admin";

export default function AdminPage() {
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const [tab, setTab] = useState("users");
  const [users, setUsers] = useState([]);
  const [matches, setMatches] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  // Simple admin guard — only let in if email is admin@matchiq.com
  useEffect(() => {
    if (!currentUser || currentUser.email !== "admin@matchiq.com") {
      navigate("/login");
    }
  }, []);

  useEffect(() => {
    loadStats();
    if (tab === "users") loadUsers();
    if (tab === "matches") loadMatches();
  }, [tab]);

  const loadStats = () => {
    fetch(`${API}/stats`)
      .then((r) => r.json())
      .then(setStats)
      .catch(() => {});
  };

  const loadUsers = () => {
    setLoading(true);
    fetch(`${API}/users`)
      .then((r) => r.json())
      .then((data) => { setUsers(data); setLoading(false); })
      .catch(() => { setLoading(false); });
  };

  const loadMatches = () => {
    setLoading(true);
    fetch(`${API}/matches`)
      .then((r) => r.json())
      .then((data) => { setMatches(data); setLoading(false); })
      .catch(() => { setLoading(false); });
  };

  const deleteUser = (id, email) => {
    if (!window.confirm(`Delete ${email}? This cannot be undone.`)) return;
    fetch(`${API}/users/${id}`, { method: "DELETE" })
      .then(() => {
        setMsg(`✅ Deleted ${email}`);
        loadUsers();
        loadStats();
        setTimeout(() => setMsg(""), 3000);
      })
      .catch(() => setMsg("❌ Delete failed"));
  };

  const rerunMatching = () => {
    fetch(`${API}/rematch`, { method: "POST" })
      .then(() => {
        setMsg("✅ Matching re-run! Reload matches tab to see fresh results.");
        setTimeout(() => setMsg(""), 4000);
      })
      .catch(() => setMsg("❌ Re-run failed"));
  };

  const getScoreColor = (score) => {
    if (score >= 75) return "#16a34a";
    if (score >= 50) return "#d97706";
    return "#dc2626";
  };

  return (
    <div style={page}>
      {/* Header */}
      <div style={header}>
        <div>
          <h1 style={title}>Admin Panel</h1>
          <p style={subtitle}>MatchIQ — internal dashboard</p>
        </div>
        <button onClick={() => navigate("/dashboard")} style={backBtn}>
          ← Back to App
        </button>
      </div>

      {/* Stats Row */}
      {stats && (
        <div style={statsRow}>
          <div style={statCard}>
            <div style={statNumber}>{stats.totalUsers}</div>
            <div style={statLabel}>Total Users</div>
          </div>
          <div style={statCard}>
            <div style={{ ...statNumber, color: "#16a34a" }}>{stats.usersWithAnswers}</div>
            <div style={statLabel}>Completed Survey</div>
          </div>
          <div style={statCard}>
            <div style={{ ...statNumber, color: "#d97706" }}>{stats.usersWithoutAnswers}</div>
            <div style={statLabel}>No Answers Yet</div>
          </div>
        </div>
      )}

      {/* Toast message */}
      {msg && <div style={toast}>{msg}</div>}

      {/* Tabs */}
      <div style={tabRow}>
        {["users", "matches"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{ ...tabBtn, ...(tab === t ? tabActive : {}) }}
          >
            {t === "users" ? "👥 Users" : "✨ Match Pairs"}
          </button>
        ))}
        <button onClick={rerunMatching} style={rematchBtn}>
          🔄 Re-run Matching
        </button>
      </div>

      {/* Loading */}
      {loading && <p style={{ color: "#888", padding: "20px" }}>Loading...</p>}

      {/* Users Table */}
      {tab === "users" && !loading && (
        <div style={tableWrap}>
          <table style={table}>
            <thead>
              <tr>
                <th style={th}>ID</th>
                <th style={th}>Email</th>
                <th style={th}>Survey Done?</th>
                <th style={th}>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} style={tr}>
                  <td style={td}>{u.id}</td>
                  <td style={td}>{u.email}</td>
                  <td style={td}>
                    <span style={u.hasAnswers ? badgeGreen : badgeGray}>
                      {u.hasAnswers ? "✓ Yes" : "✗ No"}
                    </span>
                  </td>
                  <td style={td}>
                    {u.email !== "admin@matchiq.com" && (
                      <button
                        onClick={() => deleteUser(u.id, u.email)}
                        style={deleteBtn}
                      >
                        Delete
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr><td colSpan={4} style={{ ...td, color: "#999", textAlign: "center" }}>No users found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Matches Table */}
      {tab === "matches" && !loading && (
        <div style={tableWrap}>
          <table style={table}>
            <thead>
              <tr>
                <th style={th}>User 1</th>
                <th style={th}>User 2</th>
                <th style={th}>Match Score</th>
              </tr>
            </thead>
            <tbody>
              {matches.map((m, i) => (
                <tr key={i} style={tr}>
                  <td style={td}>{m.user1}</td>
                  <td style={td}>{m.user2}</td>
                  <td style={td}>
                    <span style={{ color: getScoreColor(m.score), fontWeight: "600" }}>
                      {m.score}%
                    </span>
                    <div style={scoreBar}>
                      <div style={{ ...scoreBarFill, width: `${m.score}%`, background: getScoreColor(m.score) }} />
                    </div>
                  </td>
                </tr>
              ))}
              {matches.length === 0 && (
                <tr><td colSpan={3} style={{ ...td, color: "#999", textAlign: "center" }}>No match pairs yet (users need to fill the survey first)</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

/* ---- STYLES ---- */
const page = { padding: "32px", maxWidth: "960px", margin: "0 auto" };
const header = { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "28px" };
const title = { margin: 0, fontSize: "26px", fontWeight: "700", color: "#111" };
const subtitle = { margin: "4px 0 0", color: "#888", fontSize: "14px" };
const backBtn = { background: "none", border: "1px solid #ddd", padding: "8px 16px", borderRadius: "8px", cursor: "pointer", fontSize: "14px", color: "#555" };
const statsRow = { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "28px" };
const statCard = { background: "#fff", border: "1px solid #eee", borderRadius: "12px", padding: "20px", textAlign: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" };
const statNumber = { fontSize: "32px", fontWeight: "700", color: "#111" };
const statLabel = { fontSize: "13px", color: "#888", marginTop: "4px" };
const toast = { background: "#f0fdf4", border: "1px solid #bbf7d0", color: "#166534", padding: "12px 16px", borderRadius: "8px", marginBottom: "16px", fontSize: "14px" };
const tabRow = { display: "flex", gap: "10px", marginBottom: "20px", alignItems: "center" };
const tabBtn = { padding: "8px 18px", borderRadius: "8px", border: "1px solid #ddd", background: "#fff", cursor: "pointer", fontSize: "14px", color: "#555" };
const tabActive = { background: "#1a1a1a", color: "#fff", border: "1px solid #1a1a1a" };
const rematchBtn = { marginLeft: "auto", padding: "8px 18px", borderRadius: "8px", border: "1px solid #2d6a4f", background: "#f0fdf4", color: "#2d6a4f", cursor: "pointer", fontSize: "14px", fontWeight: "600" };
const tableWrap = { background: "#fff", borderRadius: "12px", border: "1px solid #eee", overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" };
const table = { width: "100%", borderCollapse: "collapse" };
const th = { padding: "12px 16px", textAlign: "left", fontSize: "12px", fontWeight: "600", color: "#888", textTransform: "uppercase", letterSpacing: "0.05em", background: "#fafafa", borderBottom: "1px solid #eee" };
const td = { padding: "14px 16px", fontSize: "14px", color: "#333", borderBottom: "1px solid #f5f5f5" };
const tr = {};
const badgeGreen = { background: "#f0fdf4", color: "#16a34a", padding: "3px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: "600" };
const badgeGray = { background: "#f5f5f5", color: "#999", padding: "3px 10px", borderRadius: "20px", fontSize: "12px" };
const deleteBtn = { background: "#fff0f0", color: "#dc2626", border: "1px solid #fecaca", padding: "5px 12px", borderRadius: "6px", cursor: "pointer", fontSize: "13px" };
const scoreBar = { height: "4px", background: "#f0f0f0", borderRadius: "2px", marginTop: "6px", width: "120px" };
const scoreBarFill = { height: "4px", borderRadius: "2px", transition: "width 0.3s" };