import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchById } from "./api";
import { useCart } from "./store";
export default function ProductDetail() {
  const { id } = useParams(); 
  const nav = useNavigate();
  const { add } = useCart();
  const [p, setP] = useState(null);
  const [loading, setLoading] = useState(true);
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);
  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchById(id).then((data) => {
      if (!mounted) return;
      setP(data);
      setSize(data.sizes?.[0] || "");
      setLoading(false);
    });
    return () => (mounted = false);
  }, [id]);
  if (loading)
    return (
      <div className="page">
        <div className="info">Loading...</div>
      </div>
    );
  if (!p)
    return (
      <div className="page">
        <div className="info">Not found</div>
      </div>
    );
  const onAdd = () => {
    const item = {
      id: p._id,               
      title: p.title,
      image: p.image,
      size,
      qty: Number(qty),
      priceInr: p.priceInr
    };
    add(item);
    nav("/cart");
  };
  const onBuy = () => {
    const item = {
      id: p._id,               
      title: p.title,
      image: p.image,
      size,
      qty: Number(qty),
      priceInr: p.priceInr
    };
    add(item);
    nav("/checkout", { state: { buyNow: item } });
  };
  return (
    <div className="page detailPage">
      <div className="detailWrap">
        <div className="imgBig">
          <img src={p.image} alt={p.title} />
        </div>
        <div className="infoWrap">
          <h2>{p.title}</h2>
          <div className="priceLarge">₹{p.priceInr}</div>
          <p className="desc">{p.description}</p>

          {p.sizes && p.sizes.length > 0 && (
            <div className="field">
              <label>Size</label>
              <select value={size} onChange={(e) => setSize(e.target.value)}>
                {p.sizes.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div className="field">
            <label>Qty</label>
            <input
              type="number"
              min="1"
              value={qty}
              onChange={(e) => setQty(e.target.value)}
            />
          </div>
          <div className="buttons">
            <button className="btn primary" onClick={onAdd}>
              Add to cart
            </button>
            <button className="btn" onClick={onBuy}>
              Buy now
            </button>
          </div>
          <div className="reviews">
            <h4>Reviews</h4>
            {p.reviews.map((r, index) => (
              <div key={index} className="rev">
                <div className="revHead">
                  <strong>{r.name}</strong> — {r.rating}★
                </div>
                <div className="revText">{r.text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
