---
subtitle: Embedded manual · Cross-border types
---

# Cross-border types

| Can enter crABI | Cannot enter directly |
|---|---|
| Fixed width integer, `usize`, `isize` | `str`、`String` |
| `f32`、`f64`、`bool` | `char`, enumeration, tuple |
| `*mut T`、`*const T` | Arrays, slices, references, generics |
| Recursively representable `crabi struct` | Non-C representable aggregates and vy-specific values |

The text needs to be expressed as a pointer and an explicit length, and the heap string layout of vylang cannot be treated as a NUL-terminated C string.
