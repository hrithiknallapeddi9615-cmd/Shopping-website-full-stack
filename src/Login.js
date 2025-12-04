import React, { useState } from "react";
import { login } from "./api";
import { saveAuth } from "./auth";
import { useNavigate } from "react-router-dom";
export default function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const onSubmit = async (e) => {
    e.preventDefault();
    const res = await login(email, password);
    if (res.token) {
      saveAuth({ token: res.token, user: res.user });
      nav("/");
    } else {
      alert(res.error || "Login failed");
    }
  };
  return (
    <div className="page center">
      <h2>Login</h2>
      <form onSubmit={onSubmit} className="form">
        <div className="field">
          <label>Email</label>
          <input value={email} onChange={(e)=>setEmail(e.target.value)} required />
        </div>
        <div className="field">
          <label>Password</label>
          <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
        </div>
        <button className="btn primary">Login</button>
      </form>
    </div>
  );
}
