# AI Handoff — PC Control Center

## Start here
1. Read `PROJECT_CONTEXT.md`.
2. Read `GEMINI.md` and `AGENTS.md`.
3. Inspect `README.md`, `docs/ROADMAP.md` and `docs/UPDATES.md`.
4. Inspect the exact module and context files before editing.

## Current architecture
The app is a React/TypeScript/Vite frontend hosted by Tauri 2 on Windows. Most system-facing screens remain prototypes or sample data. Do not claim real process control, telemetry, Spotify control, Explorer replacement or floating native widgets until those capabilities have been implemented and tested.

## Current interface
- Compact dark Liquid Glass dashboard with violet/cyan accents.
- Primary navigation is Inicio, Rendimiento, Procesos and Configuración; secondary modules live under Más herramientas.
- The overview uses the existing sample stats and clearly labels them as demonstration data.
- Tauri creates a Windows tray icon and native menu. The menu can open the app or navigate to Rendimiento, Procesos and Configuración. Closing the main window hides it; Salir exits.
- The tray menu is a native Windows menu, not a custom glass popup window.
- The app icon source is `src-tauri/icons/app-icon.svg`; the sidebar mark is `public/assets/pc-control-mark.svg`.

## Current update implementation
- The desktop frontend is served locally by the Rust host through the `pccontrol://` URI scheme.
- GitHub Actions builds only Vite assets on pushes to `main`, packages `dist/` into an internal ZIP and publishes the ZIP plus a JSON manifest.
- The app checks at startup and every six hours; Settings supports manual checks and user-confirmed application.
- Rust downloads the package from the project's GitHub release, verifies SHA-256, rejects unsafe archive paths/symlinks, extracts to staging and swaps the active frontend while keeping a previous copy.
- Settings and app data must remain outside the replaceable frontend directory.
- Routine frontend updates do not build NSIS/MSI installers; users never manually download or open ZIP files.
- SHA-256 detects corruption but is not a digital signature. Signed-manifest verification remains necessary before broad public distribution.
- This channel updates frontend assets only. It does not update the Tauri/Rust executable or native dependencies.

## Current work boundaries
Preserve the updater service, Update Center, app shell and existing project decisions. Avoid overwriting changes made by another tool. Reconcile imported changes rather than blindly replacing files.

## Immediate next steps
1. Run CI and Windows packaging to verify the new tray feature and generated icon assets.
2. Test the custom protocol fallback and installed ZIP frontend on Windows.
3. Add detached signature verification for the update manifest.
4. Design a separate native-host update channel without returning to installer-per-release delivery.
5. Implement read-only native telemetry before enabling destructive or privileged process controls.
6. Connect the dashboard to real telemetry and replace demo labels only after end-to-end tests.
