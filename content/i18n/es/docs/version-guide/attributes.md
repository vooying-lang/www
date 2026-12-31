---
subtitle: Guía de versiones · Espacios de atributos cerrados
---

# espacio de atributos cerrado

Las propiedades se adjuntan a elementos de lenguaje como `#[...]` y proporcionan metadatos estructurados, como compilación condicional, diseño, pruebas, derivación y comportamiento del compilador. La versión del idioma determina según qué conjunto de reglas sintácticas y semánticas se compila el archivo.

> Contenido basado en: `docs/grammar/lang/attributes.md`, `language-version.md` y `docs/langver.md`.


Los nombres, objetivos y parámetros de las propiedades son verificados por el registro unificado. Los atributos desconocidos son errores graves de forma predeterminada y no se pueden pasar silenciosamente mediante nombres escritos de manera similar.

| propiedad | usar |
|---|---|
| `#[cfg(...)]` | compilación condicional |
| `#[derive(...)]` | Lista de capacidades derivadas |
| `#[test]`、`#[ignore]` | Prueba de entrada y omisión |
| `#[repr(C)]`、`#[packed]`、`#[align(N)]` | Diseño de datos |
| `#[inline]`、`#[must_use]`、`#[deprecated]` | Restricciones de optimización y uso de API |
| `#[no_std]`、`#[executor(...)]`、`#[task]` | Capacidades de destino y configuración de ejecución |

Se pueden adjuntar propiedades a hosts legales, como raíces de paquetes, elementos de idioma, asociaciones, campos y variantes. Las propiedades a nivel de declaración y a nivel de expresión no forman parte de la gramática actual.
