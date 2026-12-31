---
subtitle: Version Guide · Enclosed attribute spaces
---

# closed attribute space

Properties are attached to language items as `#[...]` and provide structured metadata such as conditional compilation, layout, testing, derivation, and compiler behavior. The language version determines which set of syntax and semantic rules the file is compiled according to.

> Content based on: `docs/grammar/lang/attributes.md`, `language-version.md` and `docs/langver.md`.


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
