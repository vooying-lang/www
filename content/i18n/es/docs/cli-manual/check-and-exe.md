---
subtitle: Manual de línea de comando · Comprobación estática y salida nativa
---

# Comprobación estática y salida nativa

```bash
vyc check hello.vy
vyc exe --gc=auto hello.vy
```

`check` y `exe` reutilizan la misma ruta de plegado/comprobación. La producción nativa continúa sufriendo optimizaciones, caídas, efectos, corrutinas, protecciones y canalizaciones de backend duales.
