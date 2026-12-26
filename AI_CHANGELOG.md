# AI Changelog

## 2026-12-26 — Internal frontend ZIP updater
- Replaced the Tauri installer updater flow with an internal frontend ZIP update channel.
- Added a local `pccontrol://` protocol that serves downloaded frontend files and falls back to bundled assets.
- Added Rust commands to check the GitHub manifest, download the ZIP, verify SHA-256, reject unsafe paths and symbolic links, stage files and swap the active frontend.
- Added a GitHub Actions workflow that builds only Vite assets and publishes `frontend-update.zip` plus its manifest on pushes to `main`.
- Removed the Windows installer release workflow and Tauri updater/process plugins from the update path.
- Updated AI context and handoff documents to describe frontend-only scope and remaining native-host work.
- SHA-256 detects corruption but does not authenticate the manifest; signed-manifest verification and Windows end-to-end testing remain outstanding.
