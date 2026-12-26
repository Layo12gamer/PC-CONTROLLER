# AI Changelog

## 2026-12-26 — Signed desktop updater foundation
- Added Tauri updater and process plugins to the Rust host and frontend.
- Enabled updater artifact generation and configured the GitHub Releases latest.json endpoint.
- Added least-privilege updater/restart permissions.
- Added startup and six-hour background update checks.
- Added a Settings update center with manual check, release notes, progress and user-confirmed installation.
- Replaced the simple Windows release upload with the official Tauri release action and updater manifest generation.
- Added `docs/UPDATES.md` with signing setup and release checklist.
- Production activation still requires the real public key, GitHub signing secrets, successful Windows release, and an end-to-end update test.
