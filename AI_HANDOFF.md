# AI Handoff — PC Control Center

Read `PROJECT_CONTEXT.md`, `GEMINI.md`, `AGENTS.md`, `docs/ROADMAP.md` and `docs/UPDATES.md` before making changes.

## Current UI
- Compact dark Liquid Glass shell, with violet/cyan accents.
- Main dashboard shows CPU, RAM, GPU, storage, temperature and network sample values, explicitly marked as preview data.
- Primary navigation: Inicio, Rendimiento, Procesos, Configuración; secondary modules under Más herramientas.
- Search palette, toasts, module switching and tray navigation are preserved.
- The canonical user-provided mascot is `public/assets/pc-control-mark.png`, a transparent standalone fox/cat mask with a cyan visor.
- `npm run tauri:icons` generates Tauri icon sizes from that PNG. The tray uses the generated default window icon.

## Native behavior and limitations
- Tauri tray menu is native Windows UI, not a custom glass popover.
- Closing the main window hides it; tray Salir exits.
- Current module pages still contain prototype data and simulated controls. Never claim they control Windows or external accounts until connected and tested.
- The dashboard is not connected to native telemetry yet; its values are explicitly marked as preview/demo.
- Changing embedded app/tray icon requires a native-host update/reinstall; frontend ZIP packages cannot replace the Rust/Tauri executable or embedded resources.

## Update system
- Frontend ZIP updater is retained: GitHub release manifest, HTTPS download, SHA-256 verification, safe ZIP extraction and staged swap.
- SHA-256 detects corruption but is not a digital signature.
- Frontend updates do not update the Tauri/Rust host.

## Next steps
1. Validate TypeScript/Vite and the Windows Tauri package on CI.
2. Publish a new native host build for the supplied icon and tray artwork.
3. Implement read-only native telemetry and replace demo dashboard values only after Windows testing.
4. Connect process management and other system actions through explicit, permission-scoped native commands.
5. Add detached signature verification and a separate signed native-host updater.
