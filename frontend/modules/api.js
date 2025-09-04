import { API_CONFIG, ENV } from "./config.js";

export async function login(email, password) {
  const response = await fetch(`${API_CONFIG[ENV].baseUrl}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include", // Para enviar cookies
    body: JSON.stringify({ email, password }),
  });
  return response.json();
}

export async function logout() {
  const response = await fetch(`${API_CONFIG[ENV].baseUrl}/auth/logout`, {
    method: "POST",
    credentials: "include",
  });
  return response.json();
}
