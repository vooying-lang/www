---
subtitle: Conditional compilation, derivation, and feature access
intro: Use attributes to express metadata and clarify source code rules through language versions.
points:
  - Property registry with cfg
  - Derived protocol
  - language version model
---

# Properties and language versions

Properties are attached to language items as `#[...]` and provide structured metadata such as conditional compilation, layout, testing, derivation, and compiler behavior. The language version determines which set of syntax and semantic rules the file is compiled according to.

> Content based on: `docs/grammar/lang/attributes.md`, `language-version.md` and `docs/langver.md`.

## closed attribute space

Property names, targets and parameters are verified by the unified registry. Unknown attributes are hard errors by default and cannot be silently passed by similarly spelled names.

| property | use |
|---|---|
| `#[cfg(...)]` | conditional compilation |
| `#[derive(...)]` | Derived capability list |
| `#[test]`、`#[ignore]` | Test entry and skip |
| `#[repr(C)]`、`#[packed]`、`#[align(N)]` | Data layout |
| `#[inline]`、`#[must_use]`、`#[deprecated]` | Optimization and API usage constraints |
| `#[no_std]`、`#[executor(...)]`、`#[task]` | Target capabilities and execution configuration |

Properties can be attached to legal hosts such as package roots, language items, associations, fields, and variants. Statement-level and expression-level properties are not part of the current grammar.

## conditional compilation

```vy
#[cfg(debug)]
fn debug_hook() { }

#[cfg(all(unix, not(feature = "gui")))]
fn headless() { }
```

Predicates support bare keys, `key = "value"`, `all`, `any`, `not`, and Boolean constants. Multiple `#[cfg]`s in parallel are treated as conjunctions.

Unknown cfg keys give a warning and are treated as undefined; unknown property names are an error. Disabled items will be stripped before macro expansion to avoid unnecessary compile-time IO caused by disabled macros and `embed_file`.

## derived

`#[derive(Clone)]` and the corresponding Copy family capabilities are implemented by field synthesis, and handwritten impl always takes precedence. Generic parameters will obtain necessary constraints, and whether the instance satisfies Copy is determined recursively by the specific actual parameters.

Bans such as `#[derive(!Clone)]` are used to explicitly prevent synthesis. The derivation protocol has target, field, and reserved name checks, and any name cannot be considered derivable.

## language version model

The language version uses the `0.N.P` format, and the language version and package version are not confused in the current pre-1.0 stage.

The priority is as follows:

1. File frontmatter of `lang-version`.
2. `vy.toml` in `[package] lang-version`.
3. The default language version of the compiler.

The compiler also maintains a supported history of versions. The supported version set determines the legal declaration range. The latest supported version is the upper limit of the capability. The default language version only determines which version is used for undeclared files.

## Feature Access Example

| Version | representative ability |
|---|---|
| 0.4 | const generic arguments, inline for/while, asm |
| 0.6 | Effect handlers preview |
| 0.8 | declarative macro |
| 0.11 | Derived protocol |
| 0.14 | variadic generics |
| 0.15 | SIMD lane vector |
| 0.17 | Refinement type |
| 0.19 | Unified callable computing model |
| 0.23 | Declarative resource access |

A preview version does not automatically become the default version just because the feature is implemented. You should also check the language version and execution domain capabilities before using the feature.

Next chapter, [Understanding crABI, inline assembly, and low-level boundaries](/docs/intermediate/interop).
