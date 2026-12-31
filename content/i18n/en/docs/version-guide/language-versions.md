---
subtitle: Versioning Guide · Language Versioning Model
---

# language version model

The language version uses the `0.N.P` format, and the language version and package version are not confused in the current pre-1.0 stage.

The priority is as follows:

1. File frontmatter of `lang-version`.
2. `vy.toml` in `[package] lang-version`.
3. The default language version of the compiler.

The compiler also maintains a supported history of versions. The supported version set determines the legal declaration range. The latest supported version is the upper limit of the capability. The default language version only determines which version is used for undeclared files.
