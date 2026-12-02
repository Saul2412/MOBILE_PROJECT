# Guion de demo y entrega

## Antes de la presentación

```bash
npm install
cp .env.example .env     # coloca el token del equipo en EXPO_PUBLIC_API_APP_TOKEN
npx expo start           # escanea el QR con Expo Go o abre el emulador
```

Alternativas:

```bash
npx expo start --android     # emulador o dispositivo conectado
npx expo export --platform android   # verificar que el bundle compila
```

## Recorrido sugerido (8–10 minutos)

### 1. Registro y acceso (Sprint 1)
1. Abrir la app en el teléfono.
2. Crear una cuenta desde "Crear cuenta" y mostrar las validaciones
   (correo inválido, contraseña corta, contraseñas distintas).
3. Iniciar sesión y señalar que la app entra directo al catálogo.

### 2. Sesión persistente (Sprint 1)
4. Cerrar la app por completo y abrirla otra vez: la sesión sigue activa.
5. Ir a Perfil → "Cerrar sesión" y mostrar que regresa al login.

### 3. Catálogo (Sprint 2)
6. Buscar por nombre o código.
7. Cambiar de filtro por deporte y activar "Solo disponibles".
8. Deslizar hacia abajo para refrescar (pull-to-refresh).
9. Mostrar el botón "Agotado" deshabilitado en un artículo sin stock.

### 4. Solicitud de préstamo (Sprint 2)
10. Abrir el detalle de un artículo.
11. Intentar solicitar más unidades de las disponibles (mensaje de error).
12. Solicitar 2 unidades indicando cancha/actividad.
13. Volver al catálogo y mostrar que el stock bajó.
14. Abrir "Mis préstamos" y ver el préstamo con estatus y hora.

### 5. Cierre técnico
15. Mostrar las ramas `feature/sprint_1..3` y `docs/SPRINTS.md`.
16. Mostrar `npx expo export --platform android` compilando.

## Checklist de entrega

- [ ] `.env` con `EXPO_PUBLIC_API_URL` y `EXPO_PUBLIC_API_APP_TOKEN`
- [ ] La API responde y el login funciona
- [ ] `npx expo lint` sin errores
- [ ] `npx expo export --platform android` genera el bundle
- [ ] Probado en Expo Go y/o emulador Android
- [ ] `README.md` y `docs/` actualizados
- [ ] `develop` fusionado en `main` con tag `v1.0.0`

## Preguntas frecuentes del jurado

**¿Cómo se guarda la sesión?**
En `AsyncStorage` con las claves `token`, `user` y `role`. `AuthContext` la
restaura al iniciar y `AppNavigation` decide la pantalla inicial.

**¿Qué pasa si el token expira?**
`apiClient` detecta el `401`, borra la sesión y llama al handler de `AuthContext`,
que navega al login mediante `navigationRef`.

**¿Por qué dos tokens?**
`x-api-token` identifica a la aplicación (token del equipo) y `Authorization: Bearer`
al usuario. Se agregan en un único lugar: `apiClient`.

**¿Cómo se evita duplicar un préstamo?**
Con `useRef` como candado inmediato en `Detail.jsx`, antes de que React deshabilite
el botón.
