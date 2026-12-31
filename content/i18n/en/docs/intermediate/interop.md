---
subtitle: crABI, inline assembly, raw pointers and GPUs
intro: Understand explicit security boundaries around C boundaries, native interfaces, and underlying capabilities.
points:
  - crABI and C types
  - Inline assembly and raw pointers
  - GPU and bare capability boundaries
---

# FFI and underlying capabilities

crABI, inline assembly, raw pointers, and GPU-related capabilities provide low-level interfaces, but they are not boundless escape routes. Interpreters, native backends, and real devices have different support scopes.

> Content based on: `docs/grammar/compiler/ffi-*.md`, `docs/inline-asm.md`, `docs/embedded.md` and `docs/capability-matrix.md`.

## crABI

`crabi` marks functions, declaration groups, and structures that cross C boundaries, and `extern "C"` is the equivalent alias.

```vy
crabi mod libc {
    fn abs(x: i64) -> i64;
}

crabi fn answer() -> i64 { 42 }
```

`crabi mod` is used to import declarations, `crabi fn` can import or export, and `crabi struct` uses C-compatible layout. The interpreter does not support cross-boundary calls, so compilation paths such as `vyc asm` or `vyc exe` should be used.

## Cross-border types

| Can enter crABI | Cannot enter directly |
|---|---|
| Fixed width integer, `usize`, `isize` | `str`、`String` |
| `f32`、`f64`、`bool` | `char`, enumeration, tuple |
| `*mut T`、`*const T` | Arrays, slices, references, generics |
| Recursively representable `crabi struct` | Non-C representable aggregates and vy-specific values |

The text needs to be expressed as a pointer and an explicit length, and the heap string layout of vylang cannot be treated as a NUL-terminated C string.

## Calling conventions and links

The current ABI is based on the x86-64 calling convention. Integer and floating point parameters use corresponding registers respectively, and aggregates that exceed the register quota or do not meet the register classification are stacked.

Self-produced ELF can generate dynamic link information for import, and export `crabi fn` to enter the dynamic symbol table. There are still clear boundaries for callback trampolines, partial imported function references, variadic floating point, and more forms of linking.

## inline assembly

Inline assembly only takes the native compilation path, and the interpreter will explicitly reject it. For `#[asm_syntax(intel)]` and `#[asm_syntax(att)]` selected dialects, target registers, constraints, and memory operations must adhere to the corresponding ABI and security boundaries.

Inline assembly capability does not mean that all instructions, all targets and all execution domains are supported. The specific form is subject to `docs/inline-asm.md` and testing.

## Raw pointers and unsafe boundaries

Raw pointer dereferences, partial extern operations, `unchecked`, off bounds checking, and overflow wraparound are among the underlying bounds that need to be explicitly selected.

Secure code cannot rely on these escape hatches to hide ownership, aliasing, or lifecycle issues. Unimplemented forms should be rejected loudly, rather than automatically reverting to undefined behavior.

## GPU and Embedded

`#[gpu]` marks kernel. CPU simulator, `spirv-val` structure verification and real GPU device execution are three different states and cannot replace each other.

The bare/no_std capability gate only proves the corresponding language subset and static budget, and does not mean that all bare metal boot, linking and real device paths have been completed. The target capability matrix should be checked before use.

Return to the [Intermediate Language Guide](/docs/intermediate/language), or go to the [Examples Library](/examples) to continue practicing.
