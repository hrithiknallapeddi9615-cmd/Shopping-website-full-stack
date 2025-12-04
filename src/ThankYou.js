import React from "react";
import { useNavigate } from "react-router-dom";

export default function ThankYou() {
  const nav = useNavigate();
  return (
    <div className="page center">
      <h2>Thank you for purchase!</h2>
      <p>Your order is confirmed.</p>
      <button className="btn primary" onClick={() => nav("/")}>Home</button>
    </div>
  );
}
