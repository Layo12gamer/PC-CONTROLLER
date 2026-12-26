# Repository Agent Guidelines

- Read `PROJECT_CONTEXT.md` and `GEMINI.md` before significant work.
- Do not commit secrets, signing keys, tokens, credentials, or local environment files.
- Never weaken Tauri capabilities or updater signature verification to make a build pass.
- Keep Tauri IPC commands explicit and validate all arguments.
- Treat all frontend input and imported configuration as untrusted.
- Prefer small, reviewable changes; do not rewrite unrelated modules.
- Use semantic HTML, accessible labels, focus states and keyboard support.
- Keep mock data explicitly labeled until replaced by real native telemetry.
- Add tests for settings migrations, persistence and update-state handling.
- Update `AI_CHANGELOG.md`, `PROJECT_CONTEXT.md` and feature docs when architecture changes.
