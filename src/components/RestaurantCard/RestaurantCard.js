import React from 'react';
import { useNavigate } from 'react-router-dom';
import './index.css';


export default function RestaurantCard({ r }) {
    const nav = useNavigate();
    return (
        <div className="card" onClick={() => nav(`/detail/${r.id}`)}>
            <img src={r.imageURL} alt={r.name} className="card-img" />
            <h3>{r.name}</h3>
            <p>{r.address}</p>
            <span>⭐ {r.rating}</span>
        </div>
    );
}