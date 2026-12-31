---
subtitle: Guía de versiones · Modelo de versiones de lenguaje
---

# modelo de versión de idioma

La versión de idioma utiliza el formato `0.N.P`, y la versión de idioma y la versión del paquete no se confunden en la etapa actual anterior a 1.0.

La prioridad es la siguiente:

1. Portada del archivo de `lang-version`.
2. `vy.toml` en `[package] lang-version`.
3. La versión de idioma predeterminada del compilador.

El compilador también mantiene un historial de versiones admitidas. El conjunto de versiones admitidas determina el rango de declaración legal. La última versión compatible es el límite superior de la capacidad. La versión de idioma predeterminada solo determina qué versión se utiliza para archivos no declarados.
