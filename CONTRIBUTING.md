# Contribuir a PC Control Center

Gracias por interesarte en el proyecto. La prioridad es construir una aplicación de escritorio fiable, clara y segura antes de activar funciones que modifiquen Windows.

## Preparar el entorno

1. Instala Node.js 22 y npm.
2. Clona el repositorio.
3. Ejecuta `npm install`.
4. Ejecuta `npm run dev` para iniciar la interfaz web.
5. Para trabajar en el host de escritorio, instala los requisitos oficiales de Tauri para Windows y ejecuta `npm run tauri:icons` y `npm run dev:desktop`.

## Antes de enviar cambios

```bash
npm run lint
npm run build
```

Describe qué cambiaste, cómo probarlo y si afecta a Windows, Tauri o a los datos locales.

## Reglas del proyecto

- No presentes datos simulados como telemetría real.
- No agregues acciones destructivas o cambios del sistema sin confirmación explícita.
- Mantén las optimizaciones reversibles y registra su resultado.
- No introduzcas secretos, tokens ni credenciales en el repositorio.
- Las extensiones deben declarar permisos y operar con privilegios mínimos.
- Respeta la accesibilidad, el contraste y la preferencia de movimiento reducido.
- Mantén la interfaz coherente con Liquid Glass + Fluent Design sin sacrificar legibilidad.

## Pull requests

Abre una PR pequeña y enfocada. Incluye capturas cuando cambie la interfaz y señala las limitaciones que todavía no estén resueltas.
