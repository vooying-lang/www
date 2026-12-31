---
subtitle: Compilación condicional, derivación y acceso a funciones.
intro: Utilice atributos para expresar metadatos y aclarar las reglas del código fuente a través de versiones de idiomas.
points:
  - Registro de la propiedad con cfg
  - Protocolo derivado
  - modelo de versión de idioma
---

# Propiedades y versiones de idiomas

Las propiedades se adjuntan a elementos de lenguaje como `#[...]` y proporcionan metadatos estructurados, como compilación condicional, diseño, pruebas, derivación y comportamiento del compilador. La versión del idioma determina según qué conjunto de reglas sintácticas y semánticas se compila el archivo.

> Contenido basado en: `docs/grammar/lang/attributes.md`, `language-version.md` y `docs/langver.md`.

## espacio de atributos cerrado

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

## compilación condicional

```vy
#[cfg(debug)]
fn debug_hook() { }

#[cfg(all(unix, not(feature = "gui")))]
fn headless() { }
```

Los predicados admiten claves simples, `key = "value"`, `all`, `any`, `not` y constantes booleanas. Varios `#[cfg]` en paralelo se tratan como conjunciones.

Las claves de cfg desconocidas dan una advertencia y se tratan como indefinidas; Los nombres de propiedades desconocidos son un error. Los elementos deshabilitados se eliminarán antes de la expansión de la macro para evitar E/S innecesarias en tiempo de compilación causadas por macros deshabilitadas y `embed_file`.

## derivado

`#[derive(Clone)]` y las capacidades correspondientes de la familia de copia se implementan mediante síntesis de campo, y la impl escrita a mano siempre tiene prioridad. Los parámetros genéricos obtendrán las restricciones necesarias y si la instancia satisface la Copia se determina de forma recursiva mediante los parámetros reales específicos.

Prohibiciones como `#[derive(!Clone)]` se utilizan para impedir explícitamente la síntesis. El protocolo de derivación tiene comprobaciones de destino, campo y nombre reservado, y ningún nombre puede considerarse derivable.

## modelo de versión de idioma

La versión de idioma utiliza el formato `0.N.P`, y la versión de idioma y la versión del paquete no se confunden en la etapa actual anterior a 1.0.

La prioridad es la siguiente:

1. Portada del archivo de `lang-version`.
2. `vy.toml` en `[package] lang-version`.
3. La versión de idioma predeterminada del compilador.

El compilador también mantiene un historial de versiones admitidas. El conjunto de versiones admitidas determina el rango de declaración legal. La última versión compatible es el límite superior de la capacidad. La versión de idioma predeterminada solo determina qué versión se utiliza para archivos no declarados.

## Ejemplo de acceso a funciones

| Versión | capacidad representativa |
|---|---|
| 0.4 | argumentos genéricos constantes, en línea para/mientras, asm |
| 0.6 | Vista previa de los controladores de efectos |
| 0.8 | macro declarativa |
| 0.11 | Protocolo derivado |
| 0.14 | genéricos variados |
| 0.15 | Vector de carril SIMD |
| 0.17 | Tipo de refinamiento |
| 0.19 | Modelo de computación unificada invocable |
| 0.23 | Acceso declarativo a recursos |

Una versión preliminar no se convierte automáticamente en la versión predeterminada solo porque se implementa la función. También debe verificar la versión del idioma y las capacidades del dominio de ejecución antes de utilizar la función.

Siguiente capítulo, [Comprensión de crABI, ensamblaje en línea y límites de bajo nivel](/docs/intermediate/interop).
