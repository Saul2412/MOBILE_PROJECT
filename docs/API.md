# API consumida

Todas las peticiones pasan por `src/services/apiClient.js`, que agrega:

```
Content-Type: application/json
x-api-token: <EXPO_PUBLIC_API_APP_TOKEN>
Authorization: Bearer <token del usuario>
```

Base URL: `EXPO_PUBLIC_API_URL`.

## Autenticación — `AuthService`

| Método | Endpoint | Cuerpo | Descripción |
|---|---|---|---|
| POST | `/api/auth/login` | `{ email, password }` | Devuelve `{ token, user }` |
| POST | `/api/auth/register` | `{ nombre, matricula, email, password }` | Crea la cuenta (`409` si ya existe) |

## Materiales — `MaterialService`

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/sports/items` | Catálogo de material deportivo |

La respuesta se normaliza en `Catalog.jsx`: acepta un arreglo o un objeto con
`items`, `data`, `data.items`, `result` o `materials`. Si la API no devuelve
elementos se muestran datos de respaldo para no dejar la pantalla vacía.

## Préstamos — `PrestamoService`

| Método | Endpoint | Cuerpo | Descripción |
|---|---|---|---|
| GET | `/api/sports/loans` | — | Préstamos del usuario |
| POST | `/api/sports/loans` | `{ itemId, cantidad, canchaOActividad }` | Solicitar préstamo |

## Manejo de errores

| Código | Comportamiento en la app |
|---|---|
| `401` | Limpia la sesión y regresa al login (excepto en login/registro) |
| `403` | "Acceso denegado" |
| `404` | "Recurso no encontrado" |
| `409` | Registro: mensaje según matrícula o correo duplicado |
| `500` | "Error interno del servidor" |
| Error de red | Se muestra con `Alert` en la pantalla que originó la petición |

## Sesión

El token y el usuario se guardan en `AsyncStorage` (`STORAGE_KEYS`):

- `token` — JWT del usuario
- `user` — datos del usuario en JSON
- `role` — rol (`ADMIN` / `USER`)

Al recibir un `401` en un endpoint protegido, `apiClient` borra esos valores y
llama al handler registrado por `AuthContext`, que cierra la sesión y navega al login.
