# AI Handoff — PC Control Center

## Start here
1. Read `PROJECT_CONTEXT.md`.
2. Read `GEMINI.md` and `AGENTS.md`.
3. Inspect `README.md`, `docs/ROADMAP.md` and `docs/UPDATES.md`.
4. Inspect the exact module and context files before editing.

## Current architecture
The app is a React/TypeScript/Vite frontend hosted by Tauri 2 on Windows. The desktop host is still a foundation; most system-facing screens remain prototypes or sample data. Do not claim real process control, telemetry, Spotify control, Explorer replacement or floating native widgets until those capabilities have been implemented and tested.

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
The user is separately asking Google AI Studio to implement a large personalization/settings expansion. Coordinate with that work carefully: preserve the updater service, Update Center, app shell and existing project decisions. Avoid overwriting changes made by another tool. If the user imports AI Studio changes, reconcile rather than blindly replace files.

## Immediate next steps
1. Run CI and fix TypeScript, Vite or Rust host errors.
2. Test the custom protocol fallback and installed ZIP frontend on Windows.
3. Add detached signature verification for the update manifest.
4. Design a separate native-host update channel without returning to installer-per-release delivery.
5. Continue native read-only telemetry before adding destructive or privileged process controls.
6. Build the settings system with 125+ functional options, typed schema, persistence, import/export and migrations.
