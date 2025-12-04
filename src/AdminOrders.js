import React, { useEffect, useState } from "react";
import { getAllOrders } from "./api";
import { getToken, getUser } from "./auth";
export default function AdminOrders() {
  const user = getUser();
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    const load = async () => {
      const token = getToken();
      const res = await getAllOrders(token);
      setOrders(res);
    };
    load();
  }, []);
  if (!user?.isAdmin)
    return <div className="page"><h3>Admin access only</h3></div>;
  return (
    <div className="page">
      <h2>All Orders</h2>
      {orders.map((o) => (
        <div key={o._id} className="orderCard">
          <h4>Order #{o._id}</h4>
          <p><strong>User:</strong> {o.user?.email || "Guest"}</p>
          <p><strong>Total:</strong> ₹{o.totalAmount}</p>
          <ul>
            {o.items.map((it) => (
              <li key={it.id + it.size}>
                {it.title} ({it.size}) × {it.qty} — ₹{it.priceInr}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
