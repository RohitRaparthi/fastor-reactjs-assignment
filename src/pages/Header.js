import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../styles/Header.css";

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  // Hide header on login and OTP pages if desired
  const hideHeader =
    location.pathname === "/login" || location.pathname === "/otp";

  if (hideHeader) return null;

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    navigate("/login");
  };

  return (
    <header className="app-header">
      <h1 className="app-title" onClick={() => navigate("/list")}>
        🍴 Fastor
      </h1>
      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>
    </header>
  );
}
