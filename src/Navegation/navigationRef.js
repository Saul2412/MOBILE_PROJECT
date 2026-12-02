import { createNavigationContainerRef } from "@react-navigation/native";

export const navigationRef = createNavigationContainerRef();

export const goToLogin = () => {
  try {
    if (navigationRef.isReady()) {
      navigationRef.reset({ index: 0, routes: [{ name: "Login" }] });
    }
  } catch (_e) {
    // Si el navegador aún no está listo, se ignora el error
  }
};
