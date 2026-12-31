---
subtitle: comptime, reflexión y macros declarativas
intro: La evaluación, la reflexión de tipos, la expansión macro y la entrada controlada se realizan en tiempo de compilación.
points:
  - evaluación de tiempo comptime
  - Declaración y reflexión semántica
  - Macros declarativas y derivación
---

# Tiempo de compilación y macros.

Los cálculos en tiempo de compilación dejan el trabajo determinista para la fase de construcción. vylang reutiliza el intérprete para la ejecución en tiempo de compilación y proporciona genéricos constantes, reflexión, macros declarativas y acceso controlado a archivos en tiempo de compilación.

> Contenido basado en: `docs/grammar/lang/compile-comptime.md`, `compile-macros.md`, `docs/comptime-plan.md` y `docs/macros.md`.

## Bloques y expresiones de Comptime.

```vy
fn fib(n: i64) -> i64 {
    if n < 2 { n } else { fib(n - 1) + fib(n - 2) }
}

let answer = comptime { fib(10) };
```

`comptime { ... }` se evalúa en tiempo de compilación y el resultado se suma a una constante. Las posiciones que requieren un valor en tiempo de compilación también aceptan expresiones únicas como `comptime fib(10)`.

Los nombres de tiempo de ejecución, las aserciones fallidas, los resultados agregados que no se pueden plegar y el presupuesto de evaluación excedido pueden provocar errores de compilación explícitos. El número predeterminado de pasos de evaluación tiene un límite superior para evitar que los bucles infinitos o la expansión exponencial detengan el compilador.

## Modelo de evaluación constante

Las expresiones constantes restringidas usan el mini evaluador y los bloques de comptime usan el intérprete completo, y ambos comparten una tabla de valores constantes globales.

Los enteros en tiempo de compilación se calculan utilizando campos infinitos y se reducen sólo cuando se vinculan al tipo declarado; al exceder el campo de representación del tipo de destino, se informará un error en lugar de moverse silenciosamente. Entradas como `embed_file` ingresarán la huella digital de dependencia para garantizar que los cambios de contenido invaliden el caché.

## reflexión

| API | usar |
|---|---|
| `typeInfo(T)` | Tipos de tipos, nombres, campos, variantes e información de diseño disponible |
| `fieldsOf(T)` | Nombres y tipos de campos de estructura |
| `variantsOf(T)` | Variantes de enumeración |
| `semanticTypeInfo(T)` | Información semántica como implicaciones, métodos y efectos después de la verificación de tipos. |

La declaración y la reflexión del diseño se utilizan en comptime; La reflexión semántica tiene una puerta de etapa independiente, y la información del código fuente inicial no se puede utilizar para pretender ser hechos semánticos verificados.

## macro declarativa

`macro` está habilitado desde la versión de idioma 0.8:

```text
macro name {
    (matcher) => { transcriber }
}
```

Llame usando `name!(...)`, `name![...]` o `name!{...}`. Admite fragmentos como expresiones, tipos, patrones, declaraciones, identificadores, literales, bloques, rutas, visibilidad, árboles de tokens y elementos.

La macro expansión se realiza después de la síntesis del módulo y antes del plegado del comptime, con un límite superior en el número de rondas de expansión. Los enlaces comunes producidos por el transcriptor cambian de nombre a sitios mixtos, lo que reduce el riesgo de captura accidental.

## Macros procesales y derivación.

`comptime fn` puede manejar `syntax::Node` para macros de procedimientos similares a fn. `#[derive(T)]` busca `derive_T` por convención, la derivación semántica se expande y vuelve a verificar los elementos generados después de la verificación de tipos.

Las macros de atributos, los bits de modo, el modelo de higiene SyntaxContext completo y la caché de desenredado todavía están claramente delimitados, y la superficie de diseño no puede considerarse todas las capacidades actuales.

Siguiente capítulo, [Comprensión de los efectos algebraicos](/docs/advanced/effects).
