import React from "react";
import { useCart } from "./store";
import { useNavigate } from "react-router-dom";
export default function Cart() {
  const { cart, remove, clear } = useCart();
  const nav = useNavigate();
  const total = cart.reduce((s, it) => s + it.priceInr * it.qty, 0);
  return (
    <div className="page">
      <h2>Your Cart</h2>
      {cart.length === 0 && <div className="info">Cart is empty</div>}
      {cart.map((it) => (
        <div key={it.id + "-" + it.size} className="cartRow">
          <img src={it.image} alt={it.title} className="cartImg" />
          <div className="cartInfo">
            <div className="cartTitle">{it.title} {it.size && `(${it.size})`}</div>
            <div>Qty: {it.qty}</div>
            <div>Price: ₹{it.priceInr * it.qty}</div>
            <div className="cartBtns">
              <button onClick={() => { remove(it.id, it.size); }} className="btn">Remove</button>
              <button onClick={() => {  nav("/checkout", { state: { buyNow: it } }); }} className="btn primary">Buy now</button>
            </div>
          </div>
        </div>
      ))}
      {cart.length > 0 && (
        <div className="cartFooter">
          <div className="total">Total: ₹{total}</div>
          <div>
            <button className="btn" onClick={() => clear()}>Clear</button>
            <button className="btn primary" onClick={() => nav("/checkout")}>Checkout</button>
          </div>
        </div>
      )}
    </div>
  );
}
