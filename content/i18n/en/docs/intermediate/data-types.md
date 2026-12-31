---
subtitle: Recursive types, SIMD, refined types and subject areas
intro: Advanced type capabilities for data modeling, numerical calculations and boundary contracts.
points:
  - Recursive data types and multi-payload enumerations
  - SIMD lane vector
  - Refinement types and subject areas
---

# Advanced type

In addition to basic scalars, structures and enumerations, vylang also provides recursive data types, multi-load enumerations, SIMD lane vectors, refined types and subject fields. They serve data modeling, numerical calculations and boundary contracts respectively.

> Content based on: `docs/grammar/lang/types-*.md`, `science-domains.md` and `docs/langver.md`.

## Recursive data types and Box

Recursive ADT requires an explicit level of indirection to break the infinite layout. `Box<T>` provides a heap handle that enables recursive enumerations and recursive structures to have a finite size.

The compiler checks the validity of recursive definitions instead of silently overflowing during the layout calculation phase. Multi-payload enumeration handles the construction, layout, and pattern matching of tags and multiple data payloads in a unified manner.

## SIMD lane vector

Fixed-width vector types are available starting with language version 0.15:

```vy
let a: f64x4 = [1.0, 2.0, 3.0, 4.0];
let b = a * 2.0;
let lanes = a.to_array();
```

Type matrix covers `i8/u8/i16/u16/i32/u32/i64/u64/f32/f64` with 64, 128, 256, 512 bit total width. Element and width combinations outside the matrix are explicitly rejected.

- When scalars are mixed with vectors, scalars automatically splat.
- Vector comparison produces a strongly typed mask and does not directly produce bool.
- mask is used through `all()`, `any()`, `none()` and `blend()`.
- Supports lane reading and writing, shuffle, reverse, reduction and lane-by-lane conversion.

The interpreter uses lane-by-lane execution as the semantic baseline. The native side selects scalarization, SSE/AVX decomposition or the corresponding packed path based on the type and target capabilities. The existence of a certain ISA cannot be regarded as available to all hosts.

## Refinement type

As of language version 0.17, you can append pure Boolean predicates to scalar types:

```vy
type Pos = i64 where self > 0;
type Pct = i64 where self in 0..=100;
```

The refined type is the same as the base type layout, and there is no additional cost for widening toward the base type; when entering the refined domain, boundary checks are required.

Checking can occur at parameter entry, return, let binding, field writing and `as` conversion. The hierarchical proof chain eliminates provable checks and retains checked-assume when it cannot be proven.

`#[prove]` requires that all checkpoints within the function are verifiable at compile time. Container elements, reassignment, crABI and other unopened forms will be explicitly rejected.

## Subject area

`with mathematics/physics/chemistry` provides domain entry for subject computing. Subject domain declarations, DomainOp registrations, capabilities, versions, and fallbacks all go into the package interface and build fingerprint.

The current implementation and target planning must be separated: CPU simulation, ordinary library, native DomainOp and real device execution are different states and should be judged in conjunction with `docs/capability-matrix.md`.

Next chapter, [Understanding attributes and language versions](/docs/intermediate/attributes).
