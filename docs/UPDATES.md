# Desktop frontend updates

PC Control Center keeps its installed Windows desktop shell. Routine application updates are delivered as a ZIP containing frontend files only. The user never has to download, open, or run that ZIP, and routine frontend releases do not build NSIS/MSI installers.

## Automatic delivery

1. A change is pushed to `main`.
2. GitHub Actions runs the TypeScript checks and Vite production build.
3. The workflow packages `dist/` as `frontend-update.zip`, calculates SHA-256, and publishes the ZIP plus `frontend-update.json` to a GitHub Release.
4. The desktop app checks the latest manifest on startup and every six hours. Settings also supports a manual check.
5. When the user confirms, the native host downloads the ZIP, checks its SHA-256, rejects unsafe archive paths and symbolic links, extracts to a staging directory, and swaps the frontend directory.
6. The app reloads the local frontend. User settings and application data remain outside the replaceable frontend directory.

The installed frontend is served through the local `pccontrol://` protocol. A bundled fallback remains available if the downloaded frontend is missing or invalid. The previous frontend directory is retained as a rollback copy.

## Scope and limitations

- This channel updates React, CSS, images, and other files produced in `dist/`.
- It does not replace the Tauri/Rust executable or native dependencies. Changes to native commands, permissions, drivers, or Rust code require a separate native-host update channel. This workflow intentionally does not produce a new installer for every frontend change.
- The ZIP is an internal package. The app downloads and applies it; the user does not handle it.
- SHA-256 detects corruption and mismatched downloads. It is not a digital signature. Before broad public distribution, add detached signature verification for the manifest using a public key embedded in the installed host.
- Automatic checks never force a restart; applying an update requires confirmation in Settings.

## Publishing

Every push to `main` creates a frontend-only release. This workflow does not build installers or require Tauri updater signing secrets.
