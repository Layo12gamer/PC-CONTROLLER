# PC Control Center — Project Context

## Product vision
PC Control Center is a Windows desktop workspace for system insights, process management, gaming profiles, file organization, media, widgets, personalization, quick tools, automation and sandboxed extensions.

## Stack
- React 19 + TypeScript + Vite 8 + Tailwind CSS 4.
- Tauri 2 desktop host; Rust for native Windows functionality.
- SQLite is planned for durable app data; current UI preferences still use localStorage.
- GitHub Actions for CI and frontend update packages.

## Visual direction
Compact dark Liquid Glass + Fluent Design: deep navy surfaces, restrained violet/cyan gradients, fine luminous borders, rounded cards, readable typography and high information density. Avoid oversized banners, excessive empty space and decorative chart noise. The primary dashboard shows CPU, RAM, GPU, storage, temperature and network at a glance.
- The canonical mascot is the user's supplied fox/cat mask artwork with a cyan HUD visor over one eye.
- The artwork is stored at `public/assets/pc-control-mark.png` with transparent exterior background. It is the interface mark and source for generated Tauri app/tray icon assets.
- Do not draw a rounded app tile or fake app-window frame around the mascot. The OS supplies its own icon presentation.

## Navigation and tray
- Primary navigation: Inicio, Rendimiento, Procesos and Configuración.
- Secondary modules remain accessible under Más herramientas.
- Windows system tray provides Abrir, Rendimiento, Procesos y recursos, Configuración and Salir.
- Closing the main window hides it; Salir exits the application.
- The tray menu is currently a native OS menu, not a custom floating glass popover.
- The desktop window opens at 1080×720 and has a 900×600 minimum.

## Product rules
- Never present mock values as live hardware telemetry. The current dashboard labels its sample values as preview/demo data.
- Several non-system modules still use local prototype data and simulated state; do not describe them as connected to Windows or external accounts until implemented and tested.
- The web build cannot control Windows or update an installed desktop binary.
- Native features must run through the local Tauri host, with least privilege.
- Native operations must be reversible where possible and require confirmation for consequential changes.
- Do not execute arbitrary remote code or trust unverified extensions.
- Spotify integrations must use official supported APIs and respect their limitations.
- Keep update integrity checks enabled; never accept packages from arbitrary hosts.

## Delivery channels
- Web deployment updates the hosted web experience.
- The installed desktop shell serves its frontend locally through the `pccontrol://` URI scheme.
- Routine frontend changes are delivered as ZIP packages from GitHub Releases. The app downloads, verifies SHA-256, stages and swaps the frontend internally; users do not handle ZIPs and no installer is built for these updates.
- The native Tauri/Rust executable and embedded app/tray icons are separate. Changes to Rust commands, permissions, native dependencies or embedded icons need a native-host update/reinstall until a signed native updater is implemented.
- User settings and data must remain outside the replaceable frontend directory.

## Update system
See [docs/UPDATES.md](docs/UPDATES.md). The current package hash detects corruption but is not a digital signature; add signed-manifest verification before broad public distribution. Do not describe native-host updates as implemented.

## Current implementation boundary
- The dashboard UI is a compact overview with sample values, not a live telemetry provider.
- The tray icon/menu and hide-on-close behavior are native Tauri functionality.
- The menu opens/navigates the app; it does not perform PC optimization.
- Some modules remain prototypes. Their navigation is wired into the app shell, but their underlying Windows/external-service integrations are not yet implemented.
