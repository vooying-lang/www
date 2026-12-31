---
subtitle: Embedded Manual · crABI
---

# crABI

crABI, inline assembly, raw pointers, and GPU-related capabilities provide low-level interfaces, but they are not boundless escape routes. Interpreters, native backends, and real devices have different support scopes.

> Content based on: `docs/grammar/compiler/ffi-*.md`, `docs/inline-asm.md`, `docs/embedded.md` and `docs/capability-matrix.md`.


`crabi` marks functions, declaration groups, and structures that cross C boundaries, and `extern "C"` is the equivalent alias.

```vy
crabi mod libc {
    fn abs(x: i64) -> i64;
}

crabi fn answer() -> i64 { 42 }
```

`crabi mod` is used to import declarations, `crabi fn` can import or export, and `crabi struct` uses C-compatible layout. The interpreter does not support cross-boundary calls, so compilation paths such as `vyc asm` or `vyc exe` should be used.
