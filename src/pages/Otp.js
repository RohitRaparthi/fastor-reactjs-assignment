import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

export default function Otp() {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (otp === "123456") {
      localStorage.setItem("isAuthenticated", "true");
      navigate("/list");
    } else {
      alert("Incorrect OTP. Try 123456");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>OTP Verification</h2>
        <p>Enter the 6-digit code sent to your number</p>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter OTP: 123456"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            maxLength="6"
          />
          <button type="submit">Verify & Continue</button>
        </form>
      </div>
    </div>
  );
}
