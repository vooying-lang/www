---
subtitle: Release Guide · Conditional Compilation
---

# conditional compilation

```vy
#[cfg(debug)]
fn debug_hook() { }

#[cfg(all(unix, not(feature = "gui")))]
fn headless() { }
```

Predicates support bare keys, `key = "value"`, `all`, `any`, `not`, and Boolean constants. Multiple `#[cfg]`s in parallel are treated as conjunctions.

Unknown cfg keys give a warning and are treated as undefined; unknown property names are an error. Disabled items will be stripped before macro expansion to avoid unnecessary compile-time IO caused by disabled macros and `embed_file`.
