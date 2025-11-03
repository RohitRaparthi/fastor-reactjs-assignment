import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./pages/Header";
import Login from "./pages/Login";
import Otp from "./pages/Otp";
import RestaurantList from "./pages/RestaurantList";
import RestaurantDetail from "./pages/RestaurantDetail";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/otp" element={<Otp />} />
        <Route path="/list" element={<RestaurantList />} />
        <Route path="/detail/:id" element={<RestaurantDetail />} />
      </Routes>
    </>
  );
}

export default App;
