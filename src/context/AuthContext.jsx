import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { STORAGE_KEYS } from "../utils/constants";
import { setUnauthorizedHandler } from "../services/apiClient";
import { goToLogin } from "../Navegation/navigationRef";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      setUser(null);
      goToLogin();
    });
  }, []);

  useEffect(() => {
    const restoreSession = async () => {
      try {
        const savedUser = await AsyncStorage.getItem(STORAGE_KEYS.USER);
        const savedToken = await AsyncStorage.getItem(STORAGE_KEYS.TOKEN);
        if (savedUser && savedToken) {
          setUser(JSON.parse(savedUser));
        }
      } catch (_e) {
        // Si la sesión está corrupta, se ignora
      } finally {
        setLoading(false);
      }
    };
    restoreSession();
  }, []);

  const login = useCallback(async (userData, accessToken) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userData));
      if (accessToken) {
        await AsyncStorage.setItem(STORAGE_KEYS.TOKEN, accessToken);
      }
    } catch (_e) {
      // Error de almacenamiento, se ignora
    }
    setUser(userData);
  }, []);

  const logout = useCallback(async () => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS.USER);
      await AsyncStorage.removeItem(STORAGE_KEYS.ROLE);
      await AsyncStorage.removeItem(STORAGE_KEYS.TOKEN);
    } catch (_e) {
      // Error de almacenamiento, se ignora
    }
    setUser(null);
    goToLogin();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de AuthProvider");
  }
  return context;
};
