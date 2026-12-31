---
subtitle: Monomorphism, dependencies, and dynamic dispatch
intro: Complete usage and boundaries of type parameters, const generics, parameter packs, Traits and dyn Traits.
points:
  - Generic monomorphism
  - Traits and related items
  - Static dispatch and dyn Trait
---

# Generics and Traits

Generics allow data structures, functions, and implementations to reuse the same set of definitions while retaining fixed-width types and static checks. vylang generates specific instances during the type checking phase, and subsequent compilation only processes these instances without erasing generics into untyped runtime containers.

> Content basis: `docs/grammar/lang/generics.md`, `trait-*.md`, `docs/capability-matrix.md`.

## Type parameters and constraints

Generic parameters are declared using angle brackets, and constraints can be written in parameters or `where` clauses. Type parameters can have default values, and functions, structures, enumerations, type aliases, and impl can all use generics.

```vy
fn identity<T>(value: T) -> T { value }

let a = identity::<i64>(42);
let b = identity("vylang");
```

Instance derivation gives priority to explicit arguments, followed by the use of type annotations, and finally derivation based on actual parameters and field values. When necessary information is missing or constraints are not satisfied, the compiler will explicitly reject it.

## monomorphism

`vyc check` generates structured instance keys for definitions and ordered arguments, then clones the template and substitutes it. `Foo<3>` and `Foo<4>` are different types, and the generic structure will also get their own layout and shape information.

- Generic functions and methods generate concrete instances.
- Association types are normalized by specific Self.
- The default method is generated according to the impl environment.
- Instance recursive unrolling has fixed points and budget constraints to avoid infinite materialization.

## Const generic

`const N: usize` allows values ​​to be part of the type. Integers, booleans, character literals, and restricted constant expressions are allowed as arguments, floating point and string arguments are currently explicitly rejected.

The language version gate of the Const actual parameter is 0.4; the gate behavior on both sides of the declaration and call is based on `docs/langver.md`.

## variadic generics

Type parameter packs are available since language version 0.14:

```vy
fn apply<R, ...Ts>(f: fn(Ts...) -> R, ...args: Ts) -> R { f(args...) }
struct V<...Ts> { vals: Ts }
```

The parameter pack must be last and at most one. The package is normalized to a tuple in the instance. `Ts...` is only expanded at the allowed type list position, and the value bit expansion requires the corresponding tuple value.

## Traits and related items

Traits describe shared capabilities and can include methods, associated types, associated constants, and default implementations. Generic traits participate in monomorphism as well as impl, and handwritten inherent or explicit impl methods take precedence over default methods.

Trait aliases can compose existing traits, but cannot be impl targets; alias rings and supertrait rings are checked.

## Static dispatch and dyn Trait

Static dispatch is implemented at compile time and is suitable for zero-cost abstraction. `dyn Trait` uses fat values ​​to carry data and virtual table information, which is suitable for scenarios that require heterogeneous objects.

- `is` can be used for runtime type checking of dyn receivers.
- There are explicit restrictions on object safety, coercion, and available impl.
- dyn Trait's SPIR-V, bare and other execution domains have different levels of support, so you should check the capability matrix.

Next chapter, [Understanding Memory Management](/docs/intermediate/memory).
