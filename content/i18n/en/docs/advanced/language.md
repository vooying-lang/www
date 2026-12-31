---
subtitle: Semantic rules, type boundaries and execution capabilities
intro: From source code rules to execution results, comprehensively analyze type, ownership, language version and capability boundaries.
points:
  - Analyze source code rules and execution domains
  - Understanding type and ownership boundaries
  - Check evidence of current competency
---

# Language guide

This guide examines language rules from the perspective of a complete program: which language version the source code is in, how types and ownership constrain operations, and how a piece of code can be executed to produce consistent results.

## The language version is the source code contract

The language version determines the rules used in the source code. It is not the same concept as the package version and compiler version. Files can declare their own language version using frontmatter:

```vy
--- vy
lang-version = "0.3.0"
---

fn main() {
    println("Hello, vylang!");
}
```

File-level declarations take precedence over package-level defaults in `vy.toml`; the compiler default version is used when not declared. When analyzing cross-project code, you should first confirm the respective language versions and then determine whether the syntax and behavior are consistent.

## Type, Move and Borrow Common Constraint Procedures

Fixed-width types specify the representation range of values, and operations across widths require explicit conversion. Generics are subject to concrete type checking after instantiation, and trait constraints limit the implementations that can be used.

Non-scalar values ​​move by default. After ownership is transferred, the original binding cannot continue to be used; `&T` expresses read-only borrowing, and `&mut T` expresses variable borrowing. The compiler analyzes the source and valid range of references and rejects code that might produce dangling accesses or conflicting borrows.

`mut` is only authorized to modify the current binding and does not change the movement rules. When independent values ​​are required, the copy behavior is defined by the `clone()` type; cloning of a shared handle is not equivalent to a deep copy of the data in it.

## Null safety and failure belong to type contracts

The language does not have nullable references. The `Option<T>` expression value may be absent, and the `Result` expression operation may fail. The caller needs to handle it explicitly through `match`, `?`, etc.

Risks such as subscripts, null `pop`, overflows, etc. are handled by static checks or deterministic runtime errors. When analyzing function behavior, these results should be incorporated into the interface understanding along with normal return values.

## Recycling policy does not change security rules

The three recovery gears `auto`, `explicit` and `off` share ownership and borrowing disciplines. Stalls change how resources are recycled, do not turn off type checking, and do not allow invalid references.

The `off` file turns off the garbage collection service and explicitly rejects the `Gc` type family. When choosing a gear, you need to consider shared data types, deterministic requirements, and the target execution environment.

## Check current execution capabilities

The same source code can be statically checked, interpreted, or natively compiled. The scope of support for each implementation method needs to be confirmed by evidence of actual capabilities, and planned capabilities cannot be regarded as current behaviors.

```bash
vyc check app.vy
vyc run app.vy
vyc exe app.vy
```

When encountering differences between execution methods, first narrow the scope of the source code, and then check the language version, type and borrowing rules, recycling level and current capability description.

The next chapter, [In-depth compilation time and macros] (/docs/advanced/comptime); you can also continue to [Understand the compiler architecture] (/docs/advanced/architecture).
