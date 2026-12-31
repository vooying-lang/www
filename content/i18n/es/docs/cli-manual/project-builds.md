---
subtitle: Manual de línea de comando · Construcción de proyectos y ajustes preestablecidos
---

# Construcción de proyectos y ajustes preestablecidos.

```bash
vy build -D
vy build -R
vy build -Rs
vy build -Rf
vy build -Rsmall
```

| Por defecto | posición |
|---|---|
| `-D` | Depurar, priorizando la velocidad de iteración; advertirá claramente sobre la degradación del cheque prestado |
| `-R` / `-Rs` | ReleaseSafe conserva archivos de seguridad de producción totalmente comprobados |
| `-Rf` | ReleaseFast, cierra explícitamente el cheque correspondiente |
| `-Rsmall` | ReleaseSmall, orientado a la optimización del volumen del producto final |

El producto se escribe en `target/<档>/<name>` según lo configurado. `vy` y `vyc build` comparten los parámetros personalizados de perfil, optimización, inspección y volumen.
