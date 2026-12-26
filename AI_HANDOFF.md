# AI Handoff — PC Control Center

## Start here
1. Read `PROJECT_CONTEXT.md`.
2. Read `GEMINI.md` and `AGENTS.md`.
3. Inspect `README.md`, `docs/ROADMAP.md` and `docs/UPDATES.md`.
4. Inspect the exact module and context files before editing.

## Current architecture
The app is a React/TypeScript/Vite frontend hosted by Tauri 2 on Windows. The desktop host is still a foundation; most system-facing screens remain prototypes or sample data. Do not claim real process control, telemetry, Spotify control, Explorer replacement or floating native widgets until those capabilities have been implemented and tested.

## Current update implementation
- Rust plugins: `tauri-plugin-updater` and `tauri-plugin-process`.
- Frontend packages: `@tauri-apps/plugin-updater` and `@tauri-apps/plugin-process`.
- GitHub release manifest endpoint: `https://github.com/Layo12gamer/PC-CONTROLLER/releases/latest/download/latest.json`.
- Background check at startup and every six hours.
- Manual update center in Settings; the user confirms installation.
- Signed artifacts are mandatory.
- The public key is currently a placeholder. The private key and password have not been added to GitHub Actions secrets. Do not call the updater production-ready until signing setup and an end-to-end Windows upgrade test pass.

## Current work boundaries
The user is separately asking Google AI Studio to implement a large personalization/settings expansion. Coordinate with that work carefully: preserve the updater service, Update Center, app shell and existing project decisions. Avoid overwriting changes made by another tool. If the user imports AI Studio changes, reconcile rather than blindly replace files.

## Immediate next steps
1. Configure the real updater keypair and GitHub Actions secrets following `docs/UPDATES.md`.
2. Resolve any CI/type/build failures introduced by the updater integration.
3. Publish a signed Windows release and test updating an older installed version.
4. Continue native read-only telemetry before adding destructive or privileged process controls.
5. Build the settings system with 125+ functional options, typed schema, persistence, import/export and migrations.
