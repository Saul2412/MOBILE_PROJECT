import { apiClient } from "./apiClient";

export const AuthService = {
  login: (data) =>
    apiClient("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  register: (data) =>
    apiClient("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};

export const MaterialService = {
  listar: () => apiClient("/api/sports/items", { method: "GET" }),
};

export const PrestamoService = {
  listar: () => apiClient("/api/sports/loans", { method: "GET" }),
  solicitar: (data) =>
    apiClient("/api/sports/loans", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};
