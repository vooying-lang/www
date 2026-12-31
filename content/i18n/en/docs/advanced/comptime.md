---
subtitle: comptime, reflection and declarative macros
intro: Evaluation, type reflection, macro expansion, and controlled input are done at compile time.
points:
  - comptime evaluation
  - Declaration and semantic reflection
  - Declarative macros and derive
---

# Compile time and macros

Compile-time calculations leave deterministic work to the build phase. vylang reuses the interpreter for comptime execution and provides const generics, reflection, declarative macros, and controlled compile-time file access.

> Content based on: `docs/grammar/lang/compile-comptime.md`, `compile-macros.md`, `docs/comptime-plan.md` and `docs/macros.md`.

## Comptime blocks and expressions

```vy
fn fib(n: i64) -> i64 {
    if n < 2 { n } else { fib(n - 1) + fib(n - 2) }
}

let answer = comptime { fib(10) };
```

`comptime { ... }` is evaluated at compile time and the result is folded to a constant. Positions that require a compile-time value also accept single expressions such as `comptime fib(10)`.

Runtime names, failed assertions, aggregate results that cannot be folded, and evaluation budget exceeded can all cause explicit compilation errors. The default number of evaluation steps has an upper limit to prevent infinite loops or exponential expansion from stalling the compiler.

## Const evaluation model

Restricted constant expressions use the mini evaluator and comptime blocks use the full interpreter, both sharing a global const value table.

Compile-time integers are calculated using infinite fields and are narrowed only when bound to the declared type; when exceeding the target type representation field, an error will be reported instead of silently wrapping around. Inputs such as `embed_file` will enter the dependency fingerprint to ensure that content changes invalidate the cache.

## reflection

| API | use |
|---|---|
| `typeInfo(T)` | Type types, names, fields, variants and available layout information |
| `fieldsOf(T)` | Structure field names and types |
| `variantsOf(T)` | Enumeration variants |
| `semanticTypeInfo(T)` | Semantic information such as impl, methods and effects after type checking |

Declaration and layout reflection are used in comptime; semantic reflection has an independent stage gate, and early source code information cannot be used to pretend to be type-checked semantic facts.

## declarative macro

`macro` is enabled from language version 0.8:

```text
macro name {
    (matcher) => { transcriber }
}
```

Call using `name!(...)`, `name![...]` or `name!{...}`. Supports fragments such as expressions, types, patterns, statements, identifiers, literals, blocks, paths, visibility, token trees, and items.

Macro expansion is performed after module synthesis and before comptime fold, with an upper limit on the number of expansion rounds. Common bindings produced by the transcriber are mixed-site renamed, reducing the risk of accidental capture.

## Procedural macros and derivation

`comptime fn` can handle `syntax::Node` for fn-like procedural macros. `#[derive(T)]` looks for `derive_T` by convention, semantic derive expands and rechecks the generated items after type checking.

Attribute macros, mode bits, the full SyntaxContext hygiene model, and the unwind cache are still clearly delimited, and the design surface cannot all be considered current capabilities.

Next chapter, [Understanding Algebraic Effects](/docs/advanced/effects).
