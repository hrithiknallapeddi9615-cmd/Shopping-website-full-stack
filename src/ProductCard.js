import React from "react";
import { useNavigate } from "react-router-dom";
export default function ProductCard({ p }) {
  const nav = useNavigate();
  const go = () => {
    nav(`/product/${p._id}`);
  };
  return (
    <div className="card">
      <div className="imgWrap">
        <img src={p.image} alt={p.title} />
      </div>
      <h3 className="title">{p.title}</h3>
      <div className="price">₹{p.priceInr}</div>
      <div className="cardBtns">
        <button onClick={go} className="btn primary">Add</button>
      </div>
    </div>
  );
}
