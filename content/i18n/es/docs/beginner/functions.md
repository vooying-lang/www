---
subtitle: Parámetros, parámetros variables, lambdas finales y valores invocables
intro: Parámetros predeterminados, argumentos con nombre, matrices varargs, lambdas finales y modelos unificados invocables.
points:
  - Parámetros predeterminados y argumentos con nombre
  - Participación variable en lambda final.
  - Captura de cierre y valores de función.
---

# Funciones y cierres

Las funciones admiten argumentos predeterminados, argumentos con nombre, argumentos variables y lambdas finales. Los cierres y los valores de las funciones se transportan mediante un modelo invocable unificado, y las capacidades de conveniencia de las llamadas eventualmente se normalizarán para borrar las llamadas ordinarias.

> Contenido basado en: `docs/grammar/lang/functions-parameters.md`, `functions-callable-model.md` y `docs/callable-implementation.md`.

## Parámetros predeterminados

Los parámetros predeterminados deben ser consecutivos al final:

```vy
fn Button(label: str, width: i64 = 0) -> View
Button("确认")
Button("确认", 100)
```

Las expresiones predeterminadas se reevalúan en cada sitio de llamada, en lugar de solo una vez cuando se define la función. Se diagnostican discrepancias en los tipos de parámetros y parámetros requeridos faltantes.

## argumentos nombrados

Los parámetros reales nombrados usan `名称 = 值`, y los parámetros posicionales todavía están ocupados desde la izquierda:

```vy
rect(1, 2, w = 3)
rect(x = 1, y = 2, w = 3)
```

Los argumentos explícitos siempre se evalúan en el orden en que se escribe el código fuente y luego se reorganizan por firma. Se rechazarán los nombres desconocidos, la cobertura duplicada y los parámetros faltantes.

Las funciones libres, funciones genéricas, métodos heredados/rasgo y declaraciones externas admiten argumentos con nombre; Los valores de funciones locales y las llamadas de cierre no llevan nombres de parámetros y, por lo tanto, no admiten esta capacidad.

## Parámetros variables de desazucar de matriz

```vy
fn Row(...children: View) -> View
Row(a, b, c)
Row()
```

`children` en el lado de la definición es una matriz `[View]` ordinaria, y los parámetros reales redundantes en el lado de la llamada se empaquetarán en matrices. Los parámetros variables deben estar al final y no tener ningún valor predeterminado. extern no utiliza esta forma sin azúcar.

El tipo de valor de función solo conserva la forma fija `fn([T])` y no se empaquetará automáticamente nuevamente cuando se llame a través del valor de función.

## lambda final

```vy
Button("确认") { submit(); }
Button("确认") { |ev: Ev| handle(ev) }
```

El cierre final se asigna al último parámetro. Los bloques que no comienzan con `|` se tratan como cierres de parámetro cero; Los cierres con parámetros requieren una anotación explícita del tipo de parámetro en la ruta de compilación nativa.

El analizador suprime las lambdas finales al principio de `if`, `while`, `for`, `match` y `with` para evitar confundir el cuerpo del flujo de control con un cierre.

## Cierres y Capturas

Los cierres pueden capturar el entorno, y los valores de función y los cierres pueden participar en llamadas de orden superior. El modelo unificado exigible también cubre:

- Capture el diseño y la propiedad.
- Protocolo de usuario `call` y ExactlyOnce.
- Soporte gradual para poseer o tomar prestado `dyn fn`.
- Líneas de efectos y especializaciones estáticas de objetos invocables.
- El `call` de Future está separado del `poll`.

El intérprete, el backend de texto y la cobertura ELF local de estas capacidades no son del todo consistentes. En particular, algunas rutas nativas de dyn fn seguirán siendo rechazadas en voz alta y deben juzgarse junto con `docs/capability-matrix.md`.

Siguiente capítulo, [Comprensión de la ejecución, verificación y construcción de proyectos](/docs/beginner/tooling).
