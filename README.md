# CampusPlay Mobile — Préstamo de material deportivo

App móvil del sistema **CampusPlay**, compañera del [proyecto web](https://github.com/Saul2412/WEB_PROJECT).
Construida con **Expo SDK 58 + React Native 0.88 + React Navigation 7** y conectada a la misma API REST con JWT.

## Funcionalidades

- **Acceso**: registro e inicio de sesión con sesión persistente en el dispositivo.
- **Catálogo**: inventario con búsqueda, filtro por deporte, solo disponibles y pull-to-refresh.
- **Detalle**: información del material y solicitud de préstamo con validación de stock.
- **Mis préstamos**: historial con estatus, cantidad, actividad y hora de salida.
- **Perfil**: datos de la cuenta y cierre de sesión.

## Requisitos

- Node.js 20+
- [Expo Go](https://expo.dev/go) en el teléfono, o un emulador de Android / simulador de iOS
- El backend de CampusPlay disponible

## Instalación

```bash
npm install
cp .env.example .env    # coloca el token del equipo en EXPO_PUBLIC_API_APP_TOKEN
npx expo start          # escanea el QR o presiona "a" para Android
```

## Scripts

| Comando | Descripción |
|---|---|
| `npm start` | Servidor de desarrollo (Expo) |
| `npm run android` | Build y ejecución en Android (`expo run:android`) |
| `npm run ios` | Build y ejecución en iOS (`expo run:ios`) |
| `npm run lint` | Linter (`expo lint`) |
| `npx expo export --platform android` | Verifica que el bundle compila |

## Variables de entorno

Crear `.env` a partir de `.env.example`:

```env
EXPO_PUBLIC_API_URL=https://proyecto-idgs9-v1.onrender.com
EXPO_PUBLIC_API_APP_TOKEN=<token de aplicación del equipo>
```

Las variables deben empezar con `EXPO_PUBLIC_` para estar disponibles en la app.

## Arquitectura

```
App.js                        # AuthProvider + navegación
src/
├── Navegation/               # Stack (Login, Register, Catalog, Detail) y tabs
├── Screens/                  # Login, Register, Catalog, Detail, Loans, Profile
├── components/               # SportItemCard
├── context/AuthContext.jsx   # Sesión con AsyncStorage
├── services/                 # apiClient (doble JWT) + servicios por entidad
├── css/                      # Estilos por pantalla
└── utils/constants.js        # Configuración de API y claves de almacenamiento
```

El cliente `apiClient` envía `x-api-token` y `Authorization: Bearer`, y centraliza
el manejo de `401`, `403`, `404`, `409` y `500`.

## Ramas y sprints

| Rama | Contenido |
|---|---|
| `main` | Versión estable |
| `develop` | Integración |
| `feature/sprint_1` | Base, autenticación y sesión persistente |
| `feature/sprint_2` | Catálogo, detalle y préstamos |
| `feature/sprint_3` | Perfil, calidad y entrega |

Planificación completa: [`docs/SPRINTS.md`](docs/SPRINTS.md)

- [Sprint 1 — Base, autenticación y sesión](docs/sprint-1.md)
- [Sprint 2 — Catálogo, detalle y préstamos](docs/sprint-2.md)
- [Sprint 3 — Perfil, calidad y entrega](docs/sprint-3.md)
- [API consumida](docs/API.md) · [Guion de demo](docs/DEMO.md)
