# PC Control Center — Project Context

## Product vision
PC Control Center is a Windows desktop workspace for system insights, process management, gaming profiles, file organization, media, widgets, personalization, quick tools, automation and sandboxed extensions.

## Stack
- React 19 + TypeScript + Vite 8 + Tailwind CSS 4.
- Tauri 2 desktop host; Rust for native Windows functionality.
- SQLite is planned for durable app data; current UI preferences still use localStorage.
- GitHub Actions for CI and frontend update packages.

## Visual direction
Compact dark Liquid Glass + Fluent Design: deep navy surfaces, restrained purple/cyan gradients, fine luminous borders, rounded cards, clear typography and high information density. The primary dashboard should remain compact and show CPU, RAM, storage, temperature and network at a glance. The app mark is a gradient fox/cat mask with one cyan HUD visor. Avoid oversized promotional banners, excessive empty space and unnecessary decorative effects.

## Navigation and tray
- Primary navigation: Inicio, Rendimiento, Procesos and Configuración.
- Secondary modules remain accessible under Más herramientas.
- Windows system tray provides Abrir, Rendimiento, Procesos y recursos, Configuración and Salir.
- Closing the main window hides it; Salir in the tray menu exits the application.
- The tray menu is currently a native Windows menu, not a custom floating glass popover.

## Product rules
- Never present mock values as real hardware telemetry. The dashboard labels current sample values as demonstration data.
- The web build cannot control Windows or update an installed desktop binary.
- Native features must run through the local Tauri host, with least privilege.
- Native operations must be reversible where possible and require confirmation for consequential changes.
- Do not execute arbitrary remote code or trust unverified extensions.
- Spotify integrations must use official supported APIs and respect their limitations.
- Keep update integrity checks enabled; never accept packages from arbitrary hosts.

## Delivery channels
- Web deployment updates the hosted web experience.
- The installed desktop shell serves its frontend locally through the `pccontrol://` protocol.
- Routine frontend changes are delivered as ZIP packages from GitHub Releases. The app downloads, verifies SHA-256, stages and swaps the frontend internally; users do not handle ZIPs and no installer is built for these updates.
- The native Tauri/Rust executable is separate. Changes to Rust commands, permissions or native dependencies are not included in frontend ZIPs and need a separately engineered host-update channel.
- User settings and data must remain outside the replaceable frontend directory.

## Update system
See [docs/UPDATES.md](docs/UPDATES.md). The current package hash detects corruption but is not a digital signature; add signed-manifest verification before broad public distribution. Do not describe native-host updates as implemented.

## Current implementation boundary
- The dashboard is a compact UI layer over the existing sample stats. No native telemetry provider is connected yet.
- The tray icon/menu and hide-on-close behavior are native Tauri functionality.
- The menu opens/navigates the existing app; it does not perform PC optimization.
