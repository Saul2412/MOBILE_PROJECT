/**
 * Constantes globales de la aplicación
 * Proyecto B - Material Deportivo (CampusPlay)
 */

export const API_CONFIG = {
  BASE_URL: process.env.EXPO_PUBLIC_API_URL,
  APP_TOKEN: process.env.EXPO_PUBLIC_API_APP_TOKEN,
  VERSION: process.env.EXPO_PUBLIC_API_VERSION || "v1",
};

export const STORAGE_KEYS = {
  TOKEN: "token",
  USER: "user",
  ROLE: "role",
};
