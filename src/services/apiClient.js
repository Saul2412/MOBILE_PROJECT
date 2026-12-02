/**
 * Cliente HTTP genérico con doble header JWT
 * - x-api-token: token de aplicación desde variables de entorno
 * - Authorization: Bearer <token> del usuario autenticado
 * Manejo automático de errores 401, 403, 404 y 500
 */

import { API_CONFIG, STORAGE_KEYS } from "../utils/constants";
import AsyncStorage from "@react-native-async-storage/async-storage";

const getToken = async () => {
  try {
    return (await AsyncStorage.getItem(STORAGE_KEYS.TOKEN)) || null;
  } catch (_e) {
    // Error de lectura, se ignora
    return null;
  }
};

const removeToken = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEYS.TOKEN);
    await AsyncStorage.removeItem(STORAGE_KEYS.USER);
    await AsyncStorage.removeItem(STORAGE_KEYS.ROLE);
  } catch (_e) {
    // Error de escritura, se ignora
  }
};

// Rutas de autenticación: un 401 aquí significa credenciales inválidas,
// no una sesión expirada, así que no se debe cerrar sesión.
const isAuthEndpoint = (endpoint) =>
  endpoint.startsWith("/api/auth/login") ||
  endpoint.startsWith("/api/auth/register");

let onUnauthorized = null;

export const setUnauthorizedHandler = (handler) => {
  onUnauthorized = handler;
};

export const apiClient = async (endpoint, options = {}) => {
  const token = await getToken();

  const headers = {
    "Content-Type": "application/json",
    "x-api-token": API_CONFIG.APP_TOKEN,
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_CONFIG.BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  // Si la sesión expiró, limpia y notifica al navegador.
  // En login/registro el 401 son credenciales inválidas: se devuelve el
  // mensaje real de la API sin borrar la sesión.
  if (response.status === 401) {
    if (isAuthEndpoint(endpoint)) {
      const data = await response.json().catch(() => ({}));
      const detalle =
        data?.errors?.length
          ? data.errors
              .map((e) => `${e.campo || e.field}: ${e.mensaje || e.message}`)
              .join("\n")
          : data?.message || "Credenciales inválidas";
      const authError = new Error(detalle);
      authError.status = 401;
      throw authError;
    }

    await removeToken();
    if (onUnauthorized) {
      onUnauthorized();
    }
    throw new Error("Sesión expirada o no autorizada (401)");
  }

  // Sin permisos para este recurso
  if (response.status === 403) {
    throw new Error(
      "Acceso denegado. No tienes permisos para este recurso (403)"
    );
  }

  // Recurso no existe
  if (response.status === 404) {
    throw new Error("Recurso no encontrado en el servidor (404)");
  }

  // Error interno del servidor
  if (response.status === 500) {
    throw new Error("Error interno del servidor (500). Intenta más tarde.");
  }

  if (!response.ok) {
    let message = "";
    let code = "";
    let campo = "";
    let errors = [];

    try {
      const data = await response.json();
      message = data.message || "";
      code = data.code || "";
      campo = data.campo || "";
      errors = data.errors || [];
    } catch (_e) {
      message = response.statusText || "";
    }

    if (!message && errors.length) {
      message = errors
        .map((e) => `${e.campo || e.field}: ${e.mensaje || e.message}`)
        .join(". ");
    }

    const apiError = new Error(message);
    apiError.status = response.status;
    apiError.code = code;
    apiError.campo = campo;
    apiError.errors = errors || [];
    throw apiError;
  }

  try {
    return await response.json();
  } catch (_e) {
    return null;
  }
};
