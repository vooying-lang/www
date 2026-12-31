---
subtitle: Command Line Manual · Quick Look at Current Commands
---

# Quick check of current command

`vyc` is the entrance to compilers and single-file tools, while `vy` is oriented to project construction and package management. The two evolve in the same warehouse and version. `vy` reuses construction and cache implementation through the compiler library interface, instead of starting the `vyc` sub-process or duplicating the compilation pipeline.

> Content based on: `docs/build.md`, `docs/scripting.md`, `docs/grammar/toolchain/` and `docs/size.md`. This chapter only lists the current implementation as available commands, and planning capabilities are explained separately.


| Order | use | Current status |
|---|---|---|
| `vyc run file.vy` | Tree traversal interpreter execution | Realized |
| `vyc check file.vy` | Static semantic checking | Realized |
| `vyc exe file.vy` | Generate native ELF | Realized |
| `vyc build` | Single file and compatible build entry | Realized |
| `vy build` | workspace and project construction | Implemented, registry pull has not yet been implemented |
| `vy test` | File or workspace test | Corresponding vertical cutting has been realized |
