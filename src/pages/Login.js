import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

export default function Login() {
  const [mobile, setMobile] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mobile.length === 10) {
      navigate("/otp");
    } else {
      alert("Please enter a valid 10-digit mobile number");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Welcome to Fastor</h2>
        <p>Enter your mobile number to continue</p>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter Mobile Number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            maxLength="10"
          />
          <button type="submit">Continue</button>
        </form>
      </div>
    </div>
  );
}
