<div align="center">

# PC Control Center

**Un espacio de trabajo para monitorizar, organizar y personalizar Windows.**

[![Build](https://github.com/Layo12gamer/PC-CONTROLLER/actions/workflows/ci.yml/badge.svg)](https://github.com/Layo12gamer/PC-CONTROLLER/actions/workflows/ci.yml)
[![Windows Desktop](https://img.shields.io/badge/desktop-Windows-0078D4?logo=windows)](https://github.com/Layo12gamer/PC-CONTROLLER/releases)
[![Tauri 2](https://img.shields.io/badge/Tauri-2-24C8DB?logo=tauri)](https://tauri.app/)

</div>

> **Estado del proyecto: prototipo visual + base de escritorio en desarrollo.** La interfaz incluye módulos y datos de demostración. Todavía no controla procesos, hardware, archivos, Spotify ni ajustes reales de Windows. No interpretes las cifras de muestra como lecturas de tu equipo.

## Visión

PC Control Center busca reunir en una sola aplicación herramientas de rendimiento, administración de procesos, perfiles de juego, archivos, música, widgets, personalización y automatización. La experiencia visual combina **Liquid Glass**, Fluent Design y geometría técnica: superficies translúcidas, reflejos suaves, profundidad, esquinas redondeadas y detalles angulares/punteados.

## Módulos previstos

| Módulo | Objetivo |
| --- | --- |
| Dashboard | Estado general del equipo y accesos rápidos |
| Performance | Telemetría de CPU, RAM, GPU, almacenamiento y red |
| Process Manager | Inspección y administración segura de procesos |
| Gaming | Perfiles de juego y optimizaciones reversibles |
| File Explorer | Navegador de archivos con pestañas, vistas y favoritos |
| Music Center | Controles multimedia e integración autorizada con Spotify |
| Widgets | Widgets dentro de la app y flotantes en el escritorio |
| Personalization | Temas, acentos, fondos y editor de diseño |
| Quick Tools | Capturas, lanzador, portapapeles y utilidades |
| Automation | Reglas y automatizaciones configurables |
| Workshop | Sistema de extensiones con permisos explícitos |
| Settings | Preferencias, integraciones y diagnóstico |

Los módulos anteriores representan la dirección del producto; su presencia en la interfaz no significa que las integraciones nativas estén terminadas.

## Tecnología

- **Frontend:** React 19, TypeScript, Vite y Tailwind CSS.
- **Escritorio:** Tauri 2 y WebView2 en Windows.
- **Nativo (planificado):** Rust para el host y APIs de Windows; .NET solo cuando una integración especializada lo justifique.
- **Persistencia actual:** localStorage para preferencias de la interfaz.
- **Persistencia prevista:** SQLite para ajustes, widgets, historial y configuración de extensiones.

## Requisitos de desarrollo

- Windows 10/11 de 64 bits.
- Node.js 22 o una versión compatible con Vite 8.
- npm.
- Para compilar el instalador: Rust estable, Microsoft C++ Build Tools y las dependencias de Tauri para Windows. Consulta la [guía oficial de Tauri para Windows](https://v2.tauri.app/start/prerequisites/).

## Ejecutar en modo web

```bash
npm install
npm run dev
```

Vite abrirá el entorno de desarrollo en http://localhost:3000.

## Ejecutar como aplicación de escritorio

Instala primero los requisitos de Tauri para Windows y después ejecuta:

```bash
npm install
npm run tauri:icons
npm run dev:desktop
```

Para compilar localmente:

```bash
npm run build:desktop
```

Los instaladores de Windows se generan en:

- `src-tauri/target/release/bundle/nsis/`
- `src-tauri/target/release/bundle/msi/`

El instalador actual empaqueta la interfaz existente como aplicación de escritorio. **No añade por sí solo permisos ni capacidades para administrar Windows**; esas funciones requieren implementar y probar comandos nativos específicos.

## Comprobaciones

```bash
npm run lint
npm run build
```

GitHub Actions ejecuta estas comprobaciones en cada push y pull request. Cada cambio que llega a `main` genera un paquete interno `frontend-update.zip` con los archivos de la interfaz y un manifiesto de versión. La aplicación lo descarga y aplica desde GitHub sin que tengas que abrir un ZIP ni descargar un instalador nuevo. Consulta [docs/UPDATES.md](docs/UPDATES.md).

## Seguridad y principios

- No terminar ni suspender procesos críticos.
- No aplicar cambios de sistema sin consentimiento explícito.
- Preferir optimizaciones reversibles y registrar qué se modificó.
- Solicitar privilegios elevados solo para una operación concreta que realmente los necesite.
- Mantener el puente local protegido y no exponerlo a Internet.
- Aislar extensiones de terceros y aplicar permisos mínimos.
- No usar endpoints privados ni extraer credenciales de servicios externos.
- No mostrar datos inventados como si fueran telemetría real.

Consulta [SECURITY.md](SECURITY.md) para informar problemas de seguridad, [docs/ROADMAP.md](docs/ROADMAP.md) para conocer el orden de desarrollo y [docs/UPDATES.md](docs/UPDATES.md) para publicar actualizaciones.

## Contexto para herramientas de IA

Antes de modificar el proyecto, lee [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md), [GEMINI.md](GEMINI.md), [AGENTS.md](AGENTS.md) y [AI_HANDOFF.md](AI_HANDOFF.md). Los cambios asistidos por IA deben registrarse en [AI_CHANGELOG.md](AI_CHANGELOG.md).

## Estado actual

- [x] Base React + TypeScript + Vite.
- [x] Navegación y módulos visuales iniciales.
- [x] Preferencias visuales guardadas localmente.
- [x] Primera actualización del sistema Liquid Glass.
- [x] Estructura inicial Tauri 2 para empaquetado Windows.
- [x] Flujo de CI para frontend y host de escritorio.
- [x] Actualizador interno de frontend mediante paquetes ZIP y panel de actualizaciones.
- [x] Documentación de contexto y transferencia para asistentes de IA.
- [ ] Añadir firma criptográfica del manifiesto y probar una actualización real entre versiones en Windows.
- [ ] Diseñar el canal separado para actualizar el núcleo nativo sin generar instaladores en cada cambio.
- [ ] Agente nativo y telemetría real.
- [ ] Administración real y segura de procesos.
- [ ] Operaciones reales de archivos.
- [ ] Integración oficial de Spotify.
- [ ] Widgets flotantes nativos.
- [ ] Automatizaciones y Workshop con sandbox.

## Licencia

Este proyecto se distribuye bajo Apache-2.0. Consulta el archivo [LICENSE](LICENSE).
