# PC Control Center — Project Context

## Product vision
PC Control Center is a Windows desktop workspace for system insights, process management, gaming profiles, file organization, media, widgets, personalization, quick tools, automation and sandboxed extensions.

## Stack
- React 19 + TypeScript + Vite 8 + Tailwind CSS 4.
- Tauri 2 desktop host; Rust for native Windows functionality.
- SQLite is planned for durable app data; current UI preferences still use localStorage.
- GitHub Actions for CI and signed Windows releases.

## Visual direction
Hybrid Liquid Glass + Fluent Design with translucent materials, subtle blur, gradient edge lighting, controlled reflections, technical/angular accents and clear hierarchy. Avoid generic over-designed dashboards and unnecessary branding.

## Product rules
- Never present mock values as real hardware telemetry.
- The web build cannot control Windows or update an installed desktop binary.
- Native features must run through the local Tauri host, with least privilege.
- Native operations must be reversible where possible and require confirmation for consequential changes.
- Do not execute arbitrary remote code or trust unverified extensions.
- Spotify integrations must use official supported APIs and respect their limitations.
- Keep the desktop updater signature verification enabled.

## Delivery channels
- Web deployment updates the hosted web experience.
- Desktop releases are versioned, signed Tauri artifacts distributed through GitHub Releases.
- Installed desktop clients check the signed release manifest at startup and periodically.
- A website refresh alone does not silently replace the installed executable.

## Update system
See [docs/UPDATES.md](docs/UPDATES.md). Tauri updater signing keys are required before production updates can work. The public key belongs in tauri.conf.json; private key and password belong only in GitHub Actions secrets.
