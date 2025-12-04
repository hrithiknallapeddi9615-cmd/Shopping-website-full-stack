import React, { useState } from "react";
import { useCart } from "./store";
import { useNavigate, useLocation } from "react-router-dom";
import { getToken } from "./auth";
import { postOrder } from "./api";
export default function Checkout() {
  const { cart, clear } = useCart();
  const nav = useNavigate();
  const loc = useLocation();
  const buyNowItem = loc.state?.buyNow || null;
  const [opt, setOpt] = useState("upi");
  const [loading, setLoading] = useState(false);
  const items = buyNowItem ? [buyNowItem] : cart;
  const total = items.reduce((s, it) => s + it.priceInr * it.qty, 0);
  const onSubmit = async () => {
    setLoading(true);
    const payload = {
      items,
      totalAmount: total,
      paymentMethod: opt
    };
    try {
      const token = getToken();
      const res = await postOrder(token, payload);
      if (res.success) {
        if (!buyNowItem) clear();
        nav("/thankyou");
      } else {
        alert(res.error || "Order failed");
      }
    } catch {
      alert("Order failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h2>Payment</h2>

      {items.length === 0 && <div className="info">No items to pay for</div>}

      {items.map((it) => (
        <div key={it.id + "-" + it.size} className="checkoutRow">
          <img src={it.image} alt={it.title} className="checkoutImg" />
          <div>
            <div className="cartTitle">
              {it.title} {it.size && `(${it.size})`}
            </div>
            <div>Qty: {it.qty}</div>
            <div>Amount: ₹{it.priceInr * it.qty}</div>
          </div>
        </div>
      ))}

      <div className="field">
        <label>Choose payment</label>
        <div>
          <label>
            <input
              type="radio"
              name="pay"
              checked={opt === "upi"}
              onChange={() => setOpt("upi")}
            /> UPI
          </label>
          <label style={{ marginLeft: 12 }}>
            <input
              type="radio"
              name="pay"
              checked={opt === "card"}
              onChange={() => setOpt("card")}
            /> Credit Card
          </label>
        </div>
      </div>

      <div className="payFooter">
        <div>Total: ₹{total}</div>

        <button
          className="btn primary"
          onClick={onSubmit}
          disabled={loading}
        >
          {loading ? "Processing..." : "Submit payment"}
        </button>
      </div>
    </div>
  );
}
