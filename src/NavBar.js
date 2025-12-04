import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "./store";
import { getUser, clearAuth } from "./auth";
export default function NavBar() {
  const { cart } = useCart();
  const totalItems = cart.reduce((s, it) => s + it.qty, 0);
  const user = getUser();
  return (
    <nav className="nav">
      <div className="nav-left">
        <Link to="/" className="logo">Comfy Feel</Link>
      </div>
      <div className="nav-right">
        {/* USER NOT LOGGED IN */}
        {!user && (
          <>
            <Link to="/login" className="cart-btn">Login</Link>
            <Link to="/register" className="cart-btn" style={{ marginLeft: 12 }}>
              Register
            </Link>
          </>
        )}
        {/* USER LOGGED IN */}
        {user && (
          <>
            <span style={{ marginRight: 12 }}>Hi, {user.name}</span>
            {/* ADMIN PANEL */}
            {user.isAdmin && (
              <Link
                to="/admin"
                className="cart-btn"
                style={{ marginRight: 12 }}
              >
                Admin
              </Link>
            )}
            {/* LOGOUT */}
            <button
              className="btn"
              onClick={() => {
                clearAuth();
                window.location.reload();
              }}
              style={{ marginRight: 12 }}
            >
              Logout
            </button>
          </>
        )}
        {/* CART BUTTON */}
        <Link to="/cart" className="cart-btn">
          Cart ({totalItems})
        </Link>
      </div>
    </nav>
  );
}
