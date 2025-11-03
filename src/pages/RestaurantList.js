import React, { useEffect, useState } from "react";
import { fetchRestaurants } from "../api/apiService";
import { useNavigate } from "react-router-dom";
import "../styles/RestaurantList.css";

export default function RestaurantList() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchRestaurants().then((res) => {
      setRestaurants(res.data);
      setLoading(false);
    });
  }, []);

  if (loading) return <p className="loading">Loading restaurants...</p>;

  return (
    <div className="list-container">
      <h2>Discover Restaurants</h2>
      <div className="grid">
        {restaurants.map((r) => (
          <div
            key={r.id}
            className="restaurant-card"
            onClick={() => navigate(`/detail/${r.id}`)}
          >
            <img src={r.imageURL} alt={r.name} />
            <div className="card-info">
              <h3>{r.name}</h3>
              <p>{r.address}</p>
              <span className="rating">⭐ {r.rating}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
