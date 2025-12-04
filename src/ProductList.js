import React, { useEffect, useState, useRef } from "react";
import ProductCard from "./ProductCard";
import { fetchAll } from "./api";
export default function ProductList() {
  const [arr, setArr] = useState([]);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);
  const timer = useRef(null);
  useEffect(() => {
    let m = true;
    setLoading(true);
    fetchAll().then((data) => {
      if (!m) return;
      setArr(data);
      setLoading(false);
    });
    return () => (m = false);
  }, []);
  const onSearch = (e) => {
    const v = e.target.value;
    setQ(v);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {}, 300);
  };
  const shown = arr.filter((p) =>
    p.title.toLowerCase().includes(q.trim().toLowerCase())
  );
  return (
    <div className="page">
      <div className="hero">
        <h2>Comfy Feel — Clothes & More</h2>
        <input
          placeholder="Search products..."
          className="search"
          onChange={onSearch}
        />
      </div>
      <div className="grid">
        {loading && <div className="info">Loading...</div>}
        {!loading &&
          shown.map((p) => <ProductCard key={p._id} p={p} />)}
        {!loading && shown.length === 0 && (
          <div className="info">No products found</div>
        )}
      </div>
    </div>
  );
}
