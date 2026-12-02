# Sprint 2 — Catálogo, detalle y préstamos

**Duración:** Semanas 3–4
**Rama:** `feature/sprint_2`
**Objetivo:** que el usuario consulte el material, vea el detalle, solicite un préstamo y consulte los que tiene.

## Alcance

Experiencia principal del estudiante: inventario, detalle y préstamos.

## Historias de usuario

### HU-05 — Catálogo de material
> Como usuario quiero ver el material disponible para decidir qué solicitar.

**Criterios de aceptación**
- Listado con código, nombre, deporte, estado y stock (disponibles/total).
- Barra de disponibilidad y botón deshabilitado cuando está agotado.
- Búsqueda por nombre o código.
- Filtro por deporte generado desde los datos reales.
- Interruptor "Solo disponibles" y botón para limpiar filtros.
- Pull-to-refresh, estado de carga, error con reintento y lista vacía.

**Tareas**
- [x] `Screens/Catalog.jsx` con `FlatList` y `RefreshControl`.
- [x] Normalización de la respuesta de la API (tolera `items`, `data`, `result`).
- [x] `components/SportItemCard.jsx` con icono por deporte y badge de estado.
- [x] Filtros en memoria con `useMemo`.
- [x] `css/catalogStyles.js` con la paleta de la app.

### HU-06 — Detalle y solicitud de préstamo
> Como usuario quiero solicitar una cantidad indicando dónde la usaré.

**Criterios de aceptación**
- Detalle con código, nombre, disciplina, estado y disponibles.
- Cantidad validada: mínimo 1 y máximo las unidades disponibles.
- Campo obligatorio "Cancha o actividad".
- Confirmación con folio y actualización del stock al volver al catálogo.
- No se registra dos veces por doble toque.

**Tareas**
- [x] `Screens/Detail.jsx` con formulario y `Alert` de confirmación.
- [x] `PrestamoService.solicitar()`.
- [x] Candado con `useRef` contra doble envío.
- [x] Aviso al catálogo con `navigation.navigate("Catalog", { params })` para descontar stock.

### HU-07 — Mis préstamos
> Como usuario quiero ver mis préstamos y su estado.

**Criterios de aceptación**
- Lista con material, cantidad, actividad, hora de salida y estatus.
- Distingue activos de devueltos.
- Se actualiza al entrar a la pestaña y con pull-to-refresh.
- Estados de carga, error con reintento y sin préstamos.

**Tareas**
- [x] `Screens/Loans.jsx` con `useFocusEffect`.
- [x] Formateo de fechas en `es-MX`.
- [x] `MainTabs.jsx` con las pestañas de inventario y préstamos.

## Entregables

- Catálogo funcional con búsqueda, filtros y refresco.
- Detalle y solicitud de préstamo completos.
- Historial de préstamos del usuario.

## Riesgos

| Riesgo | Impacto | Mitigación |
|---|---|---|
| La API cambia el formato de respuesta | Alto | La normalización tolera varias formas y hay datos de respaldo |
| Stock desincronizado entre dispositivos | Medio | Pull-to-refresh y validación en el servidor |

## Demo del sprint

Buscar material, filtrar por deporte, abrir el detalle, solicitar 2 unidades y comprobar que el stock baja y el préstamo aparece en "Mis préstamos".
