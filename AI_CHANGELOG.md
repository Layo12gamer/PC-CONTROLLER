# AI Changelog - PC Control Center

## [2.7.0] - 2026-12-26
### Changed
- Reworked the main dashboard into a denser, more polished Liquid Glass layout with clearer hierarchy and compact metric cards.
- Added GPU usage to the dashboard overview and grouped thermal/network readings into a concise activity strip.
- Rebuilt the sidebar and top bar spacing, typography, navigation states and responsive behavior.
- Replaced the temporary vector mascot in the interface with the user's supplied fox/visor artwork as a transparent PNG asset.
- Changed the Tauri icon-generation source to the supplied artwork so the generated Windows app and tray icon use the same standalone mark.
- Reduced the default desktop window to 1080×720 with a 900×600 minimum.

### Clarified
- Sample metrics are explicitly marked as preview/demo data; this release does not claim that hardware telemetry or optimization actions are live.
- Existing module navigation, search palette, toasts, updater bootstrap and tray navigation are preserved.

### Validation
- Requires CI and a Windows Tauri build to validate PNG icon generation and packaged tray/app icon.
- The installed Tauri host still needs a native-host update/reinstall to receive a changed embedded tray icon; frontend ZIP updates cannot replace Rust/Tauri binaries.
