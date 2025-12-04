const API_BASE = "http://localhost:5000/api";
export async function fetchAll() {
  const res = await fetch(`${API_BASE}/products`);
  return await res.json();
}
export async function fetchById(id) {
  const res = await fetch(`${API_BASE}/products/${id}`);
  return await res.json();
}
export async function login(email, password) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });
  return await res.json();
}
export async function register(name, email, password) {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password })
  });
  return await res.json();
}
export async function postOrder(token, payload) {
  const res = await fetch(`${API_BASE}/orders/add`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: JSON.stringify(payload)
  });
  return await res.json();
}
export async function getAllOrders(token) {
  const res = await fetch(`${API_BASE}/orders`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return await res.json();
}
