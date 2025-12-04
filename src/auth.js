export function saveAuth({ token, user }) {
  sessionStorage.setItem("cf_token", token);
  sessionStorage.setItem("cf_user", JSON.stringify(user));
}
export function getToken() {
  return sessionStorage.getItem("cf_token");
}
export function getUser() {
  const r = sessionStorage.getItem("cf_user");
  return r ? JSON.parse(r) : null;
}
export function clearAuth() {
  sessionStorage.removeItem("cf_token");
  sessionStorage.removeItem("cf_user");
}
