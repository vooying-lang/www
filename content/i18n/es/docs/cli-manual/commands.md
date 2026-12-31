---
subtitle: Manual de línea de comandos · Vista rápida a los comandos actuales
---

# Comprobación rápida del comando actual

`vyc` es la entrada a compiladores y herramientas de archivo único, mientras que `vy` está orientado a la construcción de proyectos y gestión de paquetes. Los dos evolucionan en el mismo almacén y versión. `vy` reutiliza la construcción y la implementación de caché a través de la interfaz de la biblioteca del compilador, en lugar de iniciar el subproceso `vyc` o duplicar el proceso de compilación.

> Contenido basado en: `docs/build.md`, `docs/scripting.md`, `docs/grammar/toolchain/` y `docs/size.md`. Este capítulo solo enumera la implementación actual como comandos disponibles y las capacidades de planificación se explican por separado.


| Orden | usar | Estado actual |
|---|---|---|
| `vyc run file.vy` | Ejecución del intérprete transversal de árbol | Comprendió |
| `vyc check file.vy` | Comprobación semántica estática | Comprendió |
| `vyc exe file.vy` | Generar ELF nativo | Comprendió |
| `vyc build` | Archivo único y entrada de compilación compatible | Comprendió |
| `vy build` | espacio de trabajo y construcción de proyectos | Implementado, la extracción del registro aún no se ha implementado |
| `vy test` | Prueba de archivo o espacio de trabajo | Se ha realizado el correspondiente corte vertical. |
