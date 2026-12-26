# Instructions for Gemini / Google AI Studio

Before changing code, read `PROJECT_CONTEXT.md`, `AI_HANDOFF.md`, `AGENTS.md`, `README.md` and relevant module files.

## Required behavior
1. Inspect the existing implementation before editing. Do not assume a feature exists because a menu item or mock UI exists.
2. Preserve the existing architecture and working behavior. Do not replace the app with a fresh demo or unrelated dashboard.
3. Keep React + TypeScript + Vite for the UI and Tauri 2 + Rust for native desktop features.
4. Keep web and native desktop behavior clearly separated. Guard Tauri-only APIs so the web build remains usable.
5. Never fake Windows telemetry, process actions, filesystem results, update status, or integration connectivity.
6. Use the signed Tauri updater. Do not bypass signature verification or download executable code from arbitrary URLs.
7. Store preferences persistently, validate values, provide reset-to-defaults, and support import/export with schema versioning.
8. Implement settings as real state-backed options, not decorative switches. Every option must have a clear description, scope, default, persistence and an observable effect.
9. Keep accessibility, keyboard navigation, reduced-motion support and responsive layouts.
10. Run TypeScript checks and production build after changes. Report exact commands and results; never claim tests passed if they were not run.

## Settings requirements
When asked to expand personalization, build a searchable, categorized settings system with more than 125 genuinely distinct options. Avoid duplicate toggles, meaningless values, fake integrations or settings that have no effect. Group settings by app, appearance, layout, navigation, dashboard, widgets, notifications, updates, performance, gaming, files, media, automation, privacy, accessibility, shortcuts, backup and advanced behavior. Preserve a single source of truth and typed settings schema.

## Change reporting
Summarize files changed, working behavior, limitations, migrations and tests. Update `AI_CHANGELOG.md` and relevant documentation.
