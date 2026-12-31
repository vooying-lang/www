---
subtitle: Ownership, borrowing and third-tier recycling
intro: Ownership, borrow checking, and lifetime inference together form the foundation of memory safety.
points:
  - Unified reference model
  - Early release and third-level recycling
  - Rc, Arc and Arena
---

# Memory management

vylang's memory safety is guaranteed by a combination of ownership, move semantics, borrow checks, region inference, and explicit runtime checks. Recycling strategies can be selected on a scenario-by-scenario basis, but static security disciplines are always consistent.

> Content basis: `docs/grammar.md` §11, §26, §27, `docs/memory-safety-plan.md` and `docs/capability-matrix.md`. v2.1 in `docs/gc-tiers.md` belongs to the target design, and this chapter does not mix it with the current behavior.

## Ownership, Move and Copy

Non-scalar values ​​move by default. After the ownership is transferred, the original binding cannot continue to be used, avoiding repeated release and dangling access from the source.

`mut` only authorizes the current binding modification and does not change the move rules. When independent values ​​are required, the copy behavior is defined by the type `clone()`; `Rc<T>.clone()` clones the shared handle, not the deep copy payload.

Destruction of ordinary values ​​is based on the last point of use. The compiler uses data flow analysis to determine where a value is no longer used and schedules its release accordingly.

## Borrowing and unified reference models

`&T` expresses read-only borrowing, and `&mut T` expresses variable borrowing. Borrow checking analyzes the reference source and valid range on the control flow to ensure that the borrowed relationship is always safe.

Most code relies on inference to work. When a reference enters a structure, the compiler automatically introduces region checking through type classification, without requiring the user to turn on another function switch; only when the inference cannot be disambiguated, minimal explicit region annotation is required.

## Three current recycling levels

| gear | Current way of working | Applicable scenarios |
|---|---|---|
| `auto` | Allocations that are proven safe to be released early are released at the last point of use, and the rest are collected by garbage collection. | Default worry-free mode |
| `explicit` | Ordinary values ​​are released at the last point of use, and the GC heap carries shared data such as Rc/Arc and Gc families. | Make sure to pay equal attention to release and shared expression |
| `off` | Turn off the collector and global GC services, release ordinary values ​​​​as early as possible and reuse free storage | Deterministic resource behavior versus no-GC |

Selected via compilation parameters:

```bash
vyc exe --gc=auto app.vy
vyc exe --gc=explicit app.vy
vyc exe --gc=off app.vy
```

Third gear shares ownership and borrowing discipline. The `off` file explicitly rejects the Gc type family; the explicit sharing semantics of Rc/Arc/Weak are not the same concept as the Gc family.

## Null safety and failure expression

`Option<T>` is used when the value may be absent, and `Result` is used when the operation may fail. Risks such as subscripts, empty pops, overflows, etc. are handled by static checks or deterministic runtime errors and do not present themselves as undefined behavior.

```vy
match values.first() {
    Some(value) => println(value),
    None => println("empty"),
}
```

## Explicit sharing with Arena

- `Rc<T>` is used for single-thread or single-execution domain sharing.
- `Arc<T>` is used for cross-thread sharing that satisfies Send/Sync constraints.
- Shared ownership does not automatically provide shared mutability, modifications still require explicit internal mutability or synchronization protocols.
- Arena is used for zoned allocations with a uniform lifecycle and prevents values ​​within the zone from crossing safe boundaries through escape checks.

## How to confirm current capabilities

The coverage of memory capabilities varies with execution domain. `docs/capability-matrix.md` records the test evidence of check, interpreter, text backend, self-produced ELF, bare and hosted respectively; the target status in the roadmap cannot be directly regarded as current support.

Next, [Understand the concurrency model and its current execution boundaries](/docs/intermediate/concurrency).
