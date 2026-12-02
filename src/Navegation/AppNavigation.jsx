import React, { useEffect } from "react";
import { ActivityIndicator, View, Text, StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { navigationRef } from "./navigationRef";
import { useAuth } from "../context/AuthContext";
import Login from "../Screens/Login";
import Register from "../Screens/Register";

const Stack = createNativeStackNavigator();

/**
 * Pantalla provisional del Sprint 1.
 * En el Sprint 2 se sustituye por el catálogo con tabs (MainTabs).
 */
function HomePlaceholder() {
  return (
    <View style={styles.placeholder}>
      <Text style={styles.placeholderTitle}>Sesión iniciada</Text>
      <Text style={styles.placeholderText}>
        El catálogo de material deportivo se implementa en el Sprint 2.
      </Text>
    </View>
  );
}

export default function AppNavigation() {
  const { user, loading } = useAuth();

  // Si hay sesión guardada, entra directo al inicio.
  // Si la sesión se cierra (logout o 401), vuelve al login.
  useEffect(() => {
    if (loading || !navigationRef.isReady()) return;

    const current = navigationRef.getCurrentRoute()?.name;
    const isAuthScreen = current === "Login" || current === "Register";

    if (user && isAuthScreen) {
      navigationRef.reset({ index: 0, routes: [{ name: "Home" }] });
    }

    if (!user && current && !isAuthScreen) {
      navigationRef.reset({ index: 0, routes: [{ name: "Login" }] });
    }
  }, [user, loading]);

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#0EA5E9" />
      </View>
    );
  }

  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator
        initialRouteName={user ? "Home" : "Login"}
        screenOptions={{
          headerStyle: { backgroundColor: "#0284c7" },
          headerTintColor: "#ffffff",
          headerTitleStyle: { fontWeight: "bold" },
        }}
      >
        <Stack.Screen
          name="Login"
          component={Login}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Register"
          component={Register}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Home"
          component={HomePlaceholder}
          options={{ title: "CampusPlay" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: "center", justifyContent: "center" },
  placeholder: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#F8FAFC",
  },
  placeholderTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 8,
  },
  placeholderText: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "center",
  },
});
