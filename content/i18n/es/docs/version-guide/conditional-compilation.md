---
subtitle: Guía de lanzamiento · Compilación condicional
---

# compilación condicional

```vy
#[cfg(debug)]
fn debug_hook() { }

#[cfg(all(unix, not(feature = "gui")))]
fn headless() { }
```

Los predicados admiten claves simples, `key = "value"`, `all`, `any`, `not` y constantes booleanas. Varios `#[cfg]` en paralelo se tratan como conjunciones.

Las claves de cfg desconocidas dan una advertencia y se tratan como indefinidas; Los nombres de propiedades desconocidos son un error. Los elementos deshabilitados se eliminarán antes de la expansión de la macro para evitar E/S innecesarias en tiempo de compilación causadas por macros deshabilitadas y `embed_file`.
