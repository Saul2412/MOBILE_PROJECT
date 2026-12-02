# Plan de Sprints — CampusPlay Mobile (MOBILE_PROJECT)

App móvil de **préstamo de material deportivo universitario**, compañera del proyecto web.
Stack: **Expo SDK 58 + React Native 0.88 + React Navigation 7**, API REST con JWT (doble token).

El proyecto se divide en **3 sprints** de 2 semanas cada uno (6 semanas).

| Sprint | Tema | Semanas | Rama | Estado |
|---|---|---|---|---|
| 1 | Base, autenticación y sesión persistente | 1–2 | `feature/sprint_1` | Implementado |
| 2 | Catálogo, detalle y préstamos | 3–4 | `feature/sprint_2` | Implementado |
| 3 | Perfil, calidad y entrega | 5–6 | `feature/sprint_3` | Parcial |

## Arquitectura actual

```
App.js                        # AuthProvider + navegación
src/
├── Navegation/
│   ├── AppNavigation.jsx     # Stack: Login, Register, Catalog, Detail
│   ├── MainTabs.jsx          # Tabs: Inventario, Préstamos, Perfil
│   └── navigationRef.js      # Acceso a la navegación fuera de componentes
├── Screens/
│   ├── Login.jsx             # Acceso
│   ├── Register.jsx          # Alta de cuenta
│   ├── Catalog.jsx           # Inventario con búsqueda y filtros
│   ├── Detail.jsx            # Detalle y solicitud de préstamo
│   ├── Loans.jsx             # Mis préstamos
│   └── Profile.jsx           # Datos de la cuenta y logout
├── components/
│   └── SportItemCard.jsx     # Tarjeta de material con stock
├── context/AuthContext.jsx   # Sesión con AsyncStorage
├── services/
│   ├── apiClient.js          # fetch + doble JWT + errores 401/403/404/500
│   └── index.js              # AuthService, MaterialService, PrestamoService
├── css/                      # Estilos por pantalla
└── utils/constants.js        # API_CONFIG y STORAGE_KEYS
```

## Backlog

| ID | Historia | Sprint | Prioridad | Estado |
|---|---|---|---|---|
| HU-01 | Proyecto base con Expo y navegación | 1 | Alta | Hecho |
| HU-02 | Cliente HTTP con doble JWT y manejo de errores | 1 | Alta | Hecho |
| HU-03 | Login y registro con validaciones | 1 | Alta | Hecho |
| HU-04 | Sesión persistente y cierre automático por 401 | 1 | Alta | Hecho |
| HU-05 | Catálogo con búsqueda, filtro y stock | 2 | Alta | Hecho |
| HU-06 | Detalle y solicitud de préstamo | 2 | Alta | Hecho |
| HU-07 | Mis préstamos con estatus y refresco | 2 | Alta | Hecho |
| HU-08 | Perfil de usuario y logout | 3 | Media | Hecho |
| HU-09 | Accesibilidad y estados de carga/error | 3 | Media | Parcial |
| HU-10 | Pruebas automatizadas | 3 | Media | Pendiente |
| HU-11 | Build de entrega (APK) y documentación | 3 | Alta | Parcial |

## Flujo de trabajo

```
main      ──●────────────────────●──────────────●──▶  releases
             \                  /              /
develop   ────●────●────●──────●────●────●────●───▶  integración
               \      /        \      /
feature/sprint_1 ●───●          feature/sprint_2 ...
```

- Desarrollo en `feature/sprint_N`.
- Cierre de sprint: Pull Request a `develop`.
- `main` recibe merge solo con el sprint validado; release final `v1.0.0`.

## Definición de Terminado (DoD)

- [ ] Código en su rama `feature/sprint_N` y fusionado en `develop`
- [ ] `npx expo lint` sin errores
- [ ] `npx expo export --platform android` genera el bundle
- [ ] Criterios de aceptación verificados en dispositivo o emulador
- [ ] Documentación actualizada
- [ ] Demo revisada en el cierre del sprint

## Historial de entrega

| Rama | Commit | Contenido |
|---|---|---|
| `feature/sprint_1` | `feat(sprint-1)` | Base, cliente HTTP, autenticación y sesión persistente |
| `feature/sprint_2` | `feat(sprint-2)` | Catálogo, detalle, préstamos y navegación por tabs |
| `feature/sprint_3` | `feat(sprint-3)` | Perfil, accesibilidad, build y documentación |

`develop` integra los tres sprints y `main` queda como versión estable (`v1.0.0`).

## Detalle

- [Sprint 1 — Base, autenticación y sesión](sprint-1.md)
- [Sprint 2 — Catálogo, detalle y préstamos](sprint-2.md)
- [Sprint 3 — Perfil, calidad y entrega](sprint-3.md)
