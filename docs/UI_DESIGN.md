# PC Control Center — UI Design System

## Visual language
- Dark navy surfaces, violet brand glow and cyan highlight.
- Compact Fluent/Liquid Glass cards with restrained blur and fine borders.
- Avoid over-large headings, excessive empty space, fake live charts and oversized hero banners.
- Default desktop frame: 1080×720; minimum 900×600.

## Tokens
- Background: #070916 / #080A18
- Surface: rgba(18, 20, 43, .72)
- Border: rgba(177, 177, 255, .105)
- Primary accent: #8657FF
- Secondary accent: #20D4F5
- Text: #F6F6FF
- Muted text: #9295B3
- Card radius: 16–18px
- Spacing: 4px base, 8px rhythm

## Main dashboard
- Compact header with a one-line product title and explicit preview state.
- Overview card with CPU gauge and a single direct link to Rendimiento.
- Metric grid: CPU, RAM, GPU and storage.
- Secondary strip: CPU temperature, download, upload and latency.
- Quick links: Gaming, Explorador and Configuración.
- Demo values must remain clearly labeled until a native telemetry provider is connected.

## Navigation
- Primary: Inicio, Rendimiento, Procesos, Configuración.
- Secondary: Gaming, Explorador, Música, Widgets, Personalización, Herramientas, Automatización and Extensiones under Más herramientas.
- Search opens the existing command palette.
- The system tray uses the same standalone mascot artwork and native Windows menu.

## Brand asset
- Use `public/assets/pc-control-mark.png` as the canonical image.
- Do not put the mascot inside a faux app tile, rounded-square frame or screenshot.
- Tauri icon generation uses `npm run tauri:icons`, which now reads the supplied PNG.

## Accessibility
- All nav items and icon buttons have accessible labels or visible text.
- Focus rings remain visible.
- Reduced-motion preferences are respected.
- Keep text readable and avoid relying on color alone for status.
