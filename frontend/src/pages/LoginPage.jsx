import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    console.log("Sending:", email, password);

    try {
      const res = await fetch("http://localhost:8080/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password: password.trim(),
        }),
      });

      // 🔥 SAFE JSON parsing (no crash)
      let data = null;
      try {
        data = await res.json();
      } catch (e) {
        console.log("No JSON response from backend");
      }

      // ❌ if login failed
      if (!res.ok) {
        alert(data || "Invalid credentials");
        return;
      }

      // ❌ extra safety
      if (!data || !data.id) {
        alert("Login failed");
        return;
      }

      // ✅ success
      localStorage.setItem("currentUser", JSON.stringify(data));

      alert("Login successful!");
      if (data.email === "admin@matchiq.com") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }

    } catch (err) {
      console.error("FULL ERROR:", err);
      alert("Cannot connect to backend. Make sure it's running.");
    }
  };

  return (
    <div style={wrapper}>
      <div className="card-ui" style={box}>
        <h2>Welcome Back 👋</h2>

        <input
          className="input"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn-main" onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
}

const wrapper = {
  height: "80vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const box = {
  width: "320px",
  display: "flex",
  flexDirection: "column",
  gap: "15px",
};