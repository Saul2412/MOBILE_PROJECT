# Sprint 3 — Perfil, calidad y entrega

**Duración:** Semanas 5–6
**Rama:** `feature/sprint_3`
**Objetivo:** completar el perfil del usuario, pulir accesibilidad y estados, y dejar el build y la documentación listos para entrega.

## Alcance

Perfil, accesibilidad, pruebas, build de entrega y documentación. No se agregan funcionalidades nuevas grandes.

## Historias de usuario

### HU-08 — Perfil y cierre de sesión
> Como usuario quiero ver mis datos y poder cerrar sesión.

**Criterios de aceptación**
- Tarjeta con iniciales, nombre, correo y rol.
- Datos institucionales: nombre, correo y matrícula.
- Cerrar sesión pide confirmación y regresa al login.
- La pestaña "Perfil" aparece en la barra inferior.

**Tareas**
- [x] `Screens/Profile.jsx`.
- [x] Pestaña de perfil en `MainTabs.jsx`.
- [x] Confirmación con `Alert` antes del logout.

### HU-09 — Accesibilidad y estados
> Como usuario quiero una app clara y usable, también con lector de pantalla.

**Criterios de aceptación**
- Botones con `accessibilityRole` y `accessibilityLabel`.
- Estados de carga, error y vacío en todas las listas.
- Áreas táctiles de al menos 44 px.
- Contraste correcto en textos y badges.

**Tareas**
- [x] `accessibilityRole`/`accessibilityLabel` en tarjetas, filtros y logout.
- [x] Estados de carga/error/vacío en catálogo y préstamos.
- [x] `minHeight: 44` en botones principales.
- [ ] Revisión final con lector de pantalla (TalkBack / VoiceOver).

### HU-10 — Pruebas automatizadas
> Como equipo queremos verificar los flujos críticos antes de entregar.

**Criterios de aceptación**
- Jest + Testing Library configurados.
- Pruebas de login, normalización del catálogo y solicitud de préstamo.
- `npm run test` en verde.

**Tareas**
- [ ] Configurar Jest + `@testing-library/react-native`.
- [ ] Probar la normalización de la respuesta del catálogo.
- [ ] Probar el flujo de solicitud con la API simulada.

### HU-11 — Build de entrega y documentación
> Como equipo queremos instalar la app y presentarla.

**Criterios de aceptación**
- `npx expo export --platform android` genera el bundle sin errores.
- APK de entrega generado (EAS o build local).
- README con instalación, variables de entorno, arquitectura y comandos.
- Guion de demo y checklist de entrega.

**Tareas**
- [x] `app.json` con nombre, slug y paquete Android `com.equipob2.campusplay`.
- [x] Bundle de Android verificado con `expo export`.
- [ ] Generar APK (`eas build -p android --profile preview` o `npx expo run:android`).
- [ ] README completo y guion de demo.

## Entregables

- Perfil y logout funcionando.
- App con estados de carga/error y accesibilidad básica.
- Bundle de Android verificado y documentación de entrega.
- Release `v1.0.0`.

## Riesgos

| Riesgo | Impacto | Mitigación |
|---|---|---|
| Sin dispositivo/emulador para probar | Alto | Probar en Expo Go y en emulador Android |
| Build nativo falla por SDK/NDK | Medio | Usar EAS Build en la nube |
| Falta de tiempo para pruebas | Medio | Priorizar login y solicitud de préstamo |

## Demo del sprint

Flujo completo en el teléfono: login → catálogo con filtros → detalle → solicitar préstamo → "Mis préstamos" → perfil → cerrar sesión.
