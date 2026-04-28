import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Questionnaire() {
  const navigate = useNavigate();

  const questions = [
    { title: "Sleep Schedule", subtitle: "When do you usually sleep?", left: "Early", right: "Late" },
    { title: "Wake Time", subtitle: "When do you wake up?", left: "Early", right: "Late" },
    { title: "Cleanliness Standard", subtitle: "How clean is your space?", left: "Messy", right: "Spotless" },
    { title: "Noise Tolerance", subtitle: "Noise level preference?", left: "Quiet", right: "Loud" },
    { title: "Study Preference", subtitle: "How do you study?", left: "Alone", right: "Group" },
    { title: "Social Type", subtitle: "Your personality?", left: "Introvert", right: "Extrovert" },
    { title: "Light Preference", subtitle: "Lights while sleeping?", left: "Lights Off", right: "Lights On" },
  ];

  const [step, setStep] = useState(0);

  const [answers, setAnswers] = useState({
    "Sleep Schedule": 5,
    "Wake Time": 5,
    "Cleanliness Standard": 5,
    "Noise Tolerance": 5,
    "Study Preference": 5,
    "Social Type": 5,
    "Light Preference": 5,
  });

  const current = questions[step];

  const handleChange = (e) => {
    setAnswers({
      ...answers,
      [current.title]: Number(e.target.value),
    });
  };

  const handleNext = () => {
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      handleFinish();
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  // 🔥 UPDATED FUNCTION (CORE LOGIC)
  const handleFinish = async () => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (!currentUser) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    try {
      // 🔹 convert answers → backend format
      const formatted = Object.entries(answers).map(([key, value]) => ({
        keyName: key,
        value: value,
        user: {
          id: currentUser.id,
        },
      }));

      console.log("Sending answers:", formatted);

      const res = await fetch("http://localhost:8080/api/answers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formatted),
      });

      let data = null;
      try {
        data = await res.text();
      } catch {}

      if (!res.ok) {
        alert(data || "Failed to save answers");
        return;
      }

      alert("Answers saved!");
      navigate("/matches");

    } catch (err) {
      console.error(err);
      alert("Backend not reachable");
    }
  };

  return (
    <div style={container}>
      <div style={card}>
        <p style={{ fontSize: "14px", color: "#888" }}>
          Question {step + 1} of {questions.length}
        </p>

        <h2>{current.title}</h2>
        <p style={{ color: "#666" }}>{current.subtitle}</p>

        <input
          type="range"
          min="1"
          max="10"
          value={answers[current.title]}
          onChange={handleChange}
          style={slider}
        />

        <div style={labels}>
          <span>{current.left}</span>
          <span>{current.right}</span>
        </div>

        <div style={valueBox}>
          {answers[current.title]}
        </div>

        <div style={buttons}>
          {step > 0 && (
            <button onClick={handleBack} style={backBtn}>
              ← Back
            </button>
          )}

          <button onClick={handleNext} style={nextBtn}>
            {step === questions.length - 1 ? "Finish" : "Continue →"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* 🎨 STYLES */

const container = {
  height: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#f8f9fa",
};

const card = {
  background: "#fff",
  padding: "30px",
  borderRadius: "16px",
  width: "400px",
  textAlign: "center",
  boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
};

const slider = {
  width: "100%",
  marginTop: "20px",
};

const labels = {
  display: "flex",
  justifyContent: "space-between",
  marginTop: "10px",
  fontSize: "12px",
  color: "#777",
};

const valueBox = {
  marginTop: "15px",
  fontSize: "18px",
  fontWeight: "bold",
  background: "#ffe5ec",
  padding: "5px 12px",
  borderRadius: "10px",
  display: "inline-block",
};

const buttons = {
  marginTop: "20px",
  display: "flex",
  justifyContent: "space-between",
};

const backBtn = {
  padding: "10px 15px",
  border: "none",
  background: "#ccc",
  borderRadius: "8px",
  cursor: "pointer",
};

const nextBtn = {
  padding: "10px 20px",
  border: "none",
  background: "#e63946",
  color: "#fff",
  borderRadius: "8px",
  cursor: "pointer",
};