# Seguridad

## Alcance actual

PC Control Center se encuentra en fase de prototipo. Las cifras de hardware, procesos, archivos, perfiles de juego y reproducción musical presentes en la interfaz son datos de demostración. El prototipo no debe utilizarse como herramienta de administración real del sistema.

## Reportar una vulnerabilidad

No publiques credenciales, tokens, datos personales ni detalles explotables en un issue público. Para reportar un problema, utiliza la función **Report a vulnerability** de la pestaña Security del repositorio de GitHub.

## Principios de seguridad para futuras integraciones

- El host local solo debe aceptar conexiones locales autenticadas y validar origen, entradas y permisos.
- Nunca exponer un servicio de control del PC a Internet.
- No ejecutar permanentemente con privilegios de administrador.
- Solicitar elevación solo para la acción concreta que la requiera.
- Proteger procesos críticos y exigir confirmación antes de terminar procesos o modificar archivos.
- Mantener una lista de exclusión y permitir revertir cambios de optimización.
- No extraer credenciales ni utilizar endpoints privados de servicios externos.
- Aislar extensiones de terceros y aplicar permisos mínimos.
