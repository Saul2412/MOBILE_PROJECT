# Sprint 1 — Base, autenticación y sesión persistente

**Duración:** Semanas 1–2
**Rama:** `feature/sprint_1`
**Objetivo:** dejar la app arrancando con navegación, sesión persistente en el dispositivo y cliente HTTP con doble JWT.

## Alcance

Infraestructura del proyecto y acceso al sistema. No incluye catálogo ni préstamos.

## Historias de usuario

### HU-01 — Proyecto base con Expo
> Como desarrollador quiero el proyecto configurado para trabajar sin fricción.

**Criterios de aceptación**
- `npx expo start` levanta el servidor de desarrollo.
- `npx expo lint` pasa sin errores.
- `npx expo export --platform android` genera el bundle.
- Dependencias limpias: sin librerías que no se usan.

**Tareas**
- [x] Proyecto Expo SDK 58 + React Native 0.88.
- [x] React Navigation (stack + bottom tabs).
- [x] Limpieza de dependencias no usadas (`expo-secure-store`, `@react-navigation/stack`, `react-native-gesture-handler`, `jsonwebtoken`).
- [x] `.env.example` con las variables `EXPO_PUBLIC_*`.
- [x] `.gitignore` para `build-arm64.log`, `*.log` y artefactos de export.

### HU-02 — Cliente HTTP con doble JWT
> Como desarrollador quiero un cliente único que maneje tokens y errores.

**Criterios de aceptación**
- Todas las peticiones pasan por `apiClient`.
- Envía `x-api-token` y `Authorization: Bearer` cuando hay sesión.
- Un `401` fuera de login/registro limpia la sesión y regresa al login.
- En login/registro el `401` muestra el mensaje real de la API.
- `403`, `404`, `409` y `500` producen mensajes claros.

**Tareas**
- [x] `services/apiClient.js` con `fetch` y headers.
- [x] Tokens en `AsyncStorage`.
- [x] `setUnauthorizedHandler` para reaccionar al 401 desde el contexto.
- [x] `services/index.js` con `AuthService`, `MaterialService`, `PrestamoService`.

### HU-03 — Login y registro
> Como usuario quiero crear mi cuenta e iniciar sesión desde el teléfono.

**Criterios de aceptación**
- Login con correo y contraseña, con mensajes de error claros.
- Registro con nombre, matrícula, correo y contraseña.
- Validaciones: correo válido, mínimo 8 caracteres y confirmación igual.
- Botón deshabilitado y spinner mientras envía.
- No se ejecuta dos veces por doble toque.

**Tareas**
- [x] `Screens/Login.jsx` con `KeyboardAvoidingView` y mostrar/ocultar contraseña.
- [x] `Screens/Register.jsx` con validaciones locales.
- [x] Candado con `useRef` contra doble envío.
- [x] Manejo de `409` (matrícula o correo duplicado).

### HU-04 — Sesión persistente
> Como usuario quiero no tener que iniciar sesión cada vez que abro la app.

**Criterios de aceptación**
- Al reabrir la app, la sesión se restaura desde `AsyncStorage`.
- Con sesión, la app abre directo en el catálogo.
- Al cerrar sesión (o recibir un 401) vuelve al login.
- Mientras se restaura la sesión se muestra un indicador de carga.

**Tareas**
- [x] `context/AuthContext.jsx` con `user`, `loading`, `login`, `logout`.
- [x] `Navegation/navigationRef.js` para navegar fuera de componentes.
- [x] `AppNavigation.jsx` reacciona a los cambios de sesión.

## Entregables

- Login y registro funcionando contra la API.
- Sesión persistente en el dispositivo.
- Cliente HTTP único con manejo de errores.

## Demo del sprint

Registro de cuenta → login → cerrar y reabrir la app (la sesión sigue activa) → cerrar sesión → intentar volver al catálogo (regresa al login).
