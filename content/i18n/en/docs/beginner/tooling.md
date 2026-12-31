---
subtitle: vyc, vy and reproducible builds
intro: Covers script execution, static checking, native output, project presets, workspaces and caching.
points:
  - Run and check commands
  - Build presets
  - workspace and content-addressed caching
---

# Build tools

`vyc` is the entrance to compilers and single-file tools, while `vy` is oriented to project construction and package management. The two evolve in the same warehouse and version. `vy` reuses construction and cache implementation through the compiler library interface, instead of starting the `vyc` sub-process or duplicating the compilation pipeline.

> Content based on: `docs/build.md`, `docs/scripting.md`, `docs/grammar/toolchain/` and `docs/size.md`. This chapter only lists the current implementation as available commands, and planning capabilities are explained separately.

## Quick check of current command

| Order | use | Current status |
|---|---|---|
| `vyc run file.vy` | Tree traversal interpreter execution | Realized |
| `vyc check file.vy` | Static semantic checking | Realized |
| `vyc exe file.vy` | Generate native ELF | Realized |
| `vyc build` | Single file and compatible build entry | Realized |
| `vy build` | workspace and project construction | Implemented, registry pull has not yet been implemented |
| `vy test` | File or workspace test | Corresponding vertical cutting has been realized |

## Script execution and parameters

```bash
vyc run task.vy input.txt --verbose
```

The parameters after the script path are read through `args()`, and the script name does not enter the parameter list. Compiler parameters should be placed before the source code path.

```vy
fn main() {
    println(args());
}
```

Currently, shebang line skipping has been implemented; naked file implicit running, stdin, `vyc run --native` and in-process `eval` are still registered as plans according to `scripting.md` and cannot be written as current usage.

## Static checking and native output

```bash
vyc check hello.vy
vyc exe --gc=auto hello.vy
```

`check` and `exe` reuse the same fold/check path. Native output continues to undergo optimizations, drops, effects, coroutines, protections, and dual backend pipelines.

## Project construction and presets

```bash
vy build -D
vy build -R
vy build -Rs
vy build -Rf
vy build -Rsmall
```

| Default | position |
|---|---|
| `-D` | Debug, prioritizing iteration speed; will clearly warn about borrow check degradation |
| `-R` / `-Rs` | ReleaseSafe, retains fully checked production safety files |
| `-Rf` | ReleaseFast, explicitly close the corresponding check |
| `-Rsmall` | ReleaseSmall, oriented towards final product volume optimization |

The product is written to `target/<档>/<name>` as configured. Custom profile, optimization, inspection and volume parameters are shared by `vy` and `vyc build`.

## Workspace and dependencies

`vy.toml`, source code and optional `vy.lock` make up the project. Workspace members are mapped to deterministic action DAGs, and dependencies are executed before consumers; the same dependency wave can be run in parallel, and the results are still aggregated in a deterministic order.

The package identities, interfaces and source code snapshots that path depends on will be entered into the build fingerprint. Registry pulls, `build.vy`, and semantic-level increments are currently still incomplete.

## Caching and reproducibility

Content keys encode action types, package identities, build targets, compiler facts, options, and source/asset snapshots into unique identifiers. The source code and static assets form a fixed snapshot when read for the first time to avoid inconsistency between the syntax tree and the fingerprint caused by disk changes during the build.

Cache objects have format versions and integrity checks; illegal or damaged objects cannot be used as valid products, and rollback behavior is performed according to specific cache stages.

Next step, [Learn Testing and Verification](/docs/beginner/testing).
