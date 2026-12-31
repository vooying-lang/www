---
subtitle: crABI, ensamblaje en línea, punteros sin formato y GPU
intro: Comprenda los límites de seguridad explícitos en torno a los límites de C, las interfaces nativas y las capacidades subyacentes.
points:
  - tipos crABI y C
  - Ensamblaje en línea y punteros sin formato.
  - GPU y límites de capacidad básica
---

# FFI y capacidades subyacentes

crABI, ensamblaje en línea, punteros sin formato y capacidades relacionadas con GPU proporcionan interfaces de bajo nivel, pero no son rutas de escape ilimitadas. Los intérpretes, los backends nativos y los dispositivos reales tienen diferentes alcances de soporte.

> Contenido basado en: `docs/grammar/compiler/ffi-*.md`, `docs/inline-asm.md`, `docs/embedded.md` y `docs/capability-matrix.md`.

## crABI

`crabi` marca funciones, grupos de declaración y estructuras que cruzan los límites de C, y `extern "C"` es el alias equivalente.

```vy
crabi mod libc {
    fn abs(x: i64) -> i64;
}

crabi fn answer() -> i64 { 42 }
```

`crabi mod` se usa para importar declaraciones, `crabi fn` puede importar o exportar y `crabi struct` usa un diseño compatible con C. El intérprete no admite llamadas transfronterizas, por lo que se deben utilizar rutas de compilación como `vyc asm` o `vyc exe`.

## Tipos transfronterizos

| Puede entrar en crABI | No se puede entrar directamente |
|---|---|
| Entero de ancho fijo, `usize`, `isize` | `str`、`String` |
| `f32`、`f64`、`bool` | `char`, enumeración, tupla |
| `*mut T`、`*const T` | Matrices, cortes, referencias, genéricos. |
| `crabi struct` representable recursivamente | Agregados representables que no son C y valores específicos de vy |

El texto debe expresarse como un puntero y una longitud explícita, y el diseño de cadena de montón de vylang no puede tratarse como una cadena C terminada en NUL.

## Llamar a convenciones y enlaces

La ABI actual se basa en la convención de llamadas x86-64. Los parámetros de números enteros y de punto flotante utilizan los registros correspondientes respectivamente, y los agregados que exceden la cuota de registros o no cumplen con la clasificación de registros se apilan.

ELF de producción propia puede generar información de enlace dinámico para importar y exportar `crabi fn` para ingresar a la tabla de símbolos dinámicos. Todavía existen límites claros para los trampolines de devolución de llamadas, las referencias de funciones importadas parciales, el punto flotante variado y más formas de vinculación.

## ensamblaje en línea

El ensamblado en línea solo toma la ruta de compilación nativa y el intérprete la rechazará explícitamente. Para los dialectos seleccionados `#[asm_syntax(intel)]` y `#[asm_syntax(att)]`, los registros de destino, las restricciones y las operaciones de memoria deben cumplir con los límites de seguridad y ABI correspondientes.

La capacidad de ensamblaje en línea no significa que se admitan todas las instrucciones, todos los objetivos y todos los dominios de ejecución. El formulario específico está sujeto a `docs/inline-asm.md` y pruebas.

## Indicadores crudos y límites inseguros

Las desreferencias de puntero sin formato, las operaciones externas parciales, `unchecked`, la verificación fuera de límites y el ajuste de desbordamiento se encuentran entre los límites subyacentes que deben seleccionarse explícitamente.

El código seguro no puede depender de estas trampillas de escape para ocultar problemas de propiedad, alias o ciclo de vida. Los formularios no implementados deben rechazarse en voz alta, en lugar de volver automáticamente a un comportamiento indefinido.

## GPU e integrado

`#[gpu]` marca el núcleo. El simulador de CPU, la verificación de la estructura `spirv-val` y la ejecución real del dispositivo GPU son tres estados diferentes y no pueden reemplazarse entre sí.

La puerta de capacidad bare/no_std solo demuestra el subconjunto de lenguaje correspondiente y el presupuesto estático, y no significa que se hayan completado todas las rutas de arranque, vinculación y dispositivos reales. La matriz de capacidad objetivo debe verificarse antes de su uso.

Regrese a la [Guía de idiomas intermedios](/docs/intermediate/language) o vaya a la [Biblioteca de ejemplos](/examples) para continuar practicando.
