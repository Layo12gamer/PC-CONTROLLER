# AI Changelog - PC Control Center

## [2.5.0] - 2026-12-25
### Added
- **Comprehensive 156-Option Configuration & Personalization Hub**:
  - Implemented 15 distinct categories with 156 fully functional configuration options (Appearance & Themes, Interface & Layout, Dashboard, Widgets, Navigation & Shortcuts, Notifications & Sounds, Updates, Application Performance, Gaming & Profiles, File Explorer, Media Center, Automation, Security, Accessibility, and Profiles & Backups).
  - Centralized schema (`src/config/settingsSchema.ts`) with typed options, categories, descriptions, defaults, and control types (toggle, select, slider, color, number, text).
  - Global real-time search and filter bar across all 156 options.
  - Individual setting reset, category reset, and global reset functionality.
  - JSON configuration export and import backup tools.
- **High-End Visual Redesign (IQON & Liquid Glass Style)**:
  - Advanced glassmorphism panels (`.glass-panel`, `.glass-sidebar`, `.glass-header`), glowing borders, radial telemetry gauges, smooth animations, and custom typography.

## 2026-12-26 — Internal frontend ZIP updater
- Replaced the Tauri installer updater flow with an internal frontend ZIP update channel.
- Added a local `pccontrol://` protocol that serves downloaded frontend files and falls back to bundled assets.
- Added Rust commands to check the GitHub manifest, download the ZIP, verify SHA-256, reject unsafe paths and symbolic links, stage files and swap the active frontend.
- Added a GitHub Actions workflow that builds only Vite assets and publishes `frontend-update.zip` plus its manifest on pushes to `main`.
- Removed the Windows installer release workflow and Tauri updater/process plugins from the update path.
- Updated AI context and handoff documents to describe frontend-only scope and remaining native-host work.
- SHA-256 detects corruption but does not authenticate the manifest; signed-manifest verification and Windows end-to-end testing remain outstanding.
