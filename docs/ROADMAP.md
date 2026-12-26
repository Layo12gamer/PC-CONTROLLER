# Hoja de ruta

El orden prioriza una base verificable y segura. Una sección visual no se considera terminada hasta que sus acciones tengan una implementación real o estén claramente marcadas como demostración.

## Fase 1 — Base y distribución

- [x] React + TypeScript + Vite.
- [x] Sistema visual inicial Liquid Glass.
- [x] Host Tauri 2 para Windows.
- [x] CI de TypeScript y build web.
- [x] Flujo de generación de instaladores de Windows mediante GitHub Releases.
- [ ] Ejecutar y validar la primera compilación Windows en Actions.
- [ ] Añadir pruebas de interfaz y manejo de errores.

## Fase 2 — Integración nativa segura

- [ ] Contrato de comandos Tauri versionado.
- [ ] Diagnóstico de disponibilidad del agente nativo.
- [ ] Telemetría real de CPU, memoria, almacenamiento y red.
- [ ] Gestión de procesos con protección de procesos críticos.
- [ ] Registro de operaciones y restauración.

## Fase 3 — Archivos y gaming

- [ ] Acceso real a unidades y carpetas con confirmaciones.
- [ ] Navegación, búsqueda, pestañas y operaciones de archivos.
- [ ] Detección de juegos y perfiles reversibles.
- [ ] Restauración automática al cerrar un perfil de juego.

## Fase 4 — Música y widgets

- [ ] OAuth oficial y controles compatibles de Spotify.
- [ ] Diferenciar claramente controles disponibles y limitaciones de API.
- [ ] Widgets nativos flotantes con posición persistente.
- [ ] Pausar efectos cuando estén ocultos o se active el modo de ahorro.

## Fase 5 — Personalización, automatización y Workshop

- [ ] Temas y editor de escritorio.
- [ ] Automatizaciones con permisos explícitos.
- [ ] SDK y manifiesto de extensiones.
- [ ] Sandbox, procedencia y desinstalación segura.
