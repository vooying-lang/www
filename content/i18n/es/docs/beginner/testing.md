---
subtitle: Matriz de pruebas unitarias, diferenciación y capacidades
intro: "Utilice el programa de verificación #[test] para confirmar el rango de soporte del dominio de ejecución a través de matrices diferenciales y de capacidad."
points:
  - Prueba unitaria de prueba vyc
  - Backends duales y diferencial paralelo
  - Calibre de evidencia de matriz de capacidad
---

# Pruebas y Validación

vylang proporciona pruebas unitarias intrínsecas del lenguaje y verificación diferencial del compilador. El primero se utiliza para verificar el comportamiento del programa y el segundo se utiliza para confirmar que el intérprete, el backend de texto y el ELF de producción propia mantienen la misma semántica con diferentes dominios de ejecución.

> Contenido basado en: `docs/grammar/lang/testing.md`, `docs/verification.md`, `docs/capability-matrix.md` y `docs/test-doc-plan.md`.

## Escribir pruebas unitarias

```vy
fn add(a: i64, b: i64) -> i64 { a + b }

#[test]
fn adds() {
    assert_eq(add(1, 2), 3);
}

#[test(expect_panic = "out of bounds")]
fn rejects_invalid_index() {
    let values = [1];
    let _ = values[5];
}
```

La función de prueba debe ser una función sin parámetros, no genérica, no asíncrona/sin actores que devuelva `()` o `Result<(), str>`. La devolución de `Err` se considera un fracaso.

`#[ignore]` puede omitir pruebas y adjuntar motivos. Las propiedades no se pueden colocar por error en la ubicación de la propiedad raíz del paquete. Los archivos de prueba generalmente escriben primero funciones auxiliares u otros elementos comunes.

## Ejecutar pruebas

```bash
vyc test math.vy
vyc test math.vy --filter=adds
vyc test math.vy --exact
vyc test math.vy --list
vyc test math.vy --nocapture
```

El modo de prueba no ejecuta declaraciones de nivel superior o `main`, solo registra elementos y constantes y luego llama a las funciones de prueba una por una. Cada prueba tiene un entorno independiente y se ejecuta en serie de forma predeterminada.

Pasar las pruebas descarta la salida estándar de forma predeterminada; Las pruebas fallidas añaden el resultado. `--nocapture` conserva todas las salidas.

Actualmente, `vyc test` utiliza el intérprete como base para la semántica de ejecución. La ejecución de pruebas nativas, `#[bench]` y `#[stress]` se encuentran en el alcance posterior.

## Productos comunes y código de prueba.

`vyc run`, `exe`, `asm` y `build` eliminarán las funciones de prueba para evitar que el código de prueba contamine los productos comunes. Las vistas de examen como `parse`, `check`, `hir` y `lir` aún conservan la información correspondiente para facilitar el diagnóstico.

## Verificación diferencial del compilador

| Validar dimensiones | Objetivo |
|---|---|
| intérprete ↔ nativo | Confirmar que la semántica de ejecución es consistente |
| Backend de texto ↔ ELF casero | Confirmar que los productos de backend dual se comportan de manera consistente |
| serie ↔ paralelo | La programación de confirmación no cambia el producto determinista |
| caché frío ↔ caché caliente | Confirmar que la recuperación de caché no cambia el diagnóstico ni la producción |
| Pinzas positivas y negativas. | Verificación simultánea de proceso legal y rechazo rotundo |

La "prueba aprobada" solo prueba los escenarios cubiertos reales y no puede actualizarse automáticamente a una prueba formal completa o un compromiso de capacidad no probada.

## matriz de competencias

Los registros `docs/capability-matrix.md` admiten el estado mediante verificación estática, ejecución interpretada, backend de texto, ELF local, SPIR-V, bare metal, capacidad de asignación y entorno de host.

Al leer documentación o escribir un programa, también debe confirmar la versión del idioma, el dominio de ejecución y la evidencia de la prueba. Los estados objetivo en los documentos de planificación no reemplazan las capacidades actuales.

Siguiente capítulo, [Consulte el índice de errores de compilación](/docs/beginner/errors), o regrese a la [Guía de idiomas para principiantes](/docs/beginner/language).
