import React, { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { navigationRef } from "./navigationRef";
import { useAuth } from "../context/AuthContext";
import Login from "../Screens/Login";
import Register from "../Screens/Register";
import MainTabs from "./MainTabs";
import Detail from "../Screens/Detail";

const Stack = createNativeStackNavigator();

export default function AppNavigation() {
  const { user, loading } = useAuth();

  // Si hay sesión guardada, entra directo al catálogo.
  // Si la sesión se cierra (logout o 401), vuelve al login.
  useEffect(() => {
    if (loading || !navigationRef.isReady()) return;

    const current = navigationRef.getCurrentRoute()?.name;
    const isAuthScreen = current === "Login" || current === "Register";

    if (user && isAuthScreen) {
      navigationRef.reset({ index: 0, routes: [{ name: "Catalog" }] });
    }

    if (!user && current && !isAuthScreen) {
      navigationRef.reset({ index: 0, routes: [{ name: "Login" }] });
    }
  }, [user, loading]);

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator size="large" color="#0EA5E9" />
      </View>
    );
  }

  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator
        initialRouteName={user ? "Catalog" : "Login"}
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
          name="Catalog"
          component={MainTabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Detail"
          component={Detail}
          options={{ title: "Detalle" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
