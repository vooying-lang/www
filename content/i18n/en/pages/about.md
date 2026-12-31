---
subtitle: Project positioning, design principles and brand description.
---

# About Vooying Language

Vooying Language (English **vooying-lang**, referred to as **vylang**) is an independently designed system programming language. Language implementations, compilers, runtimes, and toolchains evolve around the same goal: to make safety, performance, and expressiveness no longer a trade-off.

## Brand and name

- Chinese name: **Vooying Language**
- English name: **vooying-lang**
- Common abbreviation: **vylang**
- Compiler command: `vyc`
- Project build command: `vy`
- Source file extension: `.vy`

## design principles

### Safe is the default

Ownership, borrow checking, non-null references, and explicit failure expressions form the basis of the language. Security capabilities are not optional plug-ins, nor are they add-on analysis tools after the fact.

### Arrive directly at native

From lexical analysis and type checking to machine code and ELF, the compilation pipeline is controlled autonomously. Language design and code generation can co-evolve around the same semantic goals.

### Clear project boundaries

Layered maintenance of language specifications, compilers, library families, runtimes and tool chains. Current capabilities and future routes are marked separately, without using marketing language to cover up implementation boundaries.

## Current status

The current complete implementation target of the project is **Linux x86-64**. The compiler is currently implemented in Rust, and the long-term goal is to be bootstrapped by vylang.

## Content maintenance

The documents of this website are written in Markdown, and content maintenance is completed by modifying the `content/docs` and `content/pages` source files in the project.
