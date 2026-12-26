# AI Changelog - PC Control Center

## [2.6.0] - 2026-12-26
### Added
- Compact Liquid Glass dashboard aligned with the approved PC Control Center visual direction.
- Spanish primary navigation for Inicio, Rendimiento, Procesos and Configuración, with secondary modules grouped under Más herramientas.
- Dashboard overview for CPU, RAM, storage, CPU temperature, network throughput and latency, plus quick navigation cards.
- Explicit demo-data labels throughout the overview; no simulated metric is presented as live Windows telemetry.
- New gradient fox/cat mark with a single cyan HUD visor, used by the app sidebar and Tauri icon source.
- Native Windows system-tray icon and menu for opening the app, jumping to Rendimiento, Procesos and Configuración, and exiting.
- Closing the main window now hides it to the system tray instead of terminating the process.
- Reduced default desktop window dimensions for a more compact first impression.

### Changed
- Replaced the oversized dashboard cards and promotional banner with a denser, more readable information hierarchy.
- Simplified the top bar and sidebar while preserving access to secondary modules.
- Kept existing frontend update bootstrap and GitHub ZIP update channel intact.

### Validation
- CI and Windows packaging must confirm the Tauri tray feature and icon generation on the hosted Windows runner.
- Native telemetry and actual PC optimization remain unimplemented; the dashboard clearly labels sample values.
