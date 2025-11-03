import React, { useRef, useEffect } from "react";
import { useParams } from "react-router-dom";
import { mockRestaurants } from "../api/mockData";

export default function RestaurantDetail() {
  const { id } = useParams();
  const restaurant = mockRestaurants.find((r) => String(r.id) === String(id));
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!restaurant) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = restaurant.imageURL;

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0, img.width, img.height);
    };

    img.onerror = (e) => console.error("Image load error:", e);
  }, [restaurant]);

  if (!restaurant) return <p>Restaurant not found</p>;

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>{restaurant.name}</h2>
      <canvas ref={canvasRef} style={{ border: "1px solid #ccc" }} />
    </div>
  );
}
