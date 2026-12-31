---
subtitle: Type systems, pattern matching, and callable values
intro: On top of basic syntax, combine generics, traits, enumerations, closures and statement-level expression capabilities.
points:
  - Combining Generics and Traits
  - Organize branches using pattern matching
  - Understand function values ​​and execution capability boundaries
---

# Language guide

This guide is intended for readers who can already write basic programs, focusing on combining expressions, generics, traits, enumerations, and callable values ​​into reusable program structures.

## Organize calculations with expressions

`if`, `match` and `loop` can all produce values. The expression at the end of the function directly becomes the return value, so branches and calculations can be written in the same layer:

```vy
fn fib(n: i64) -> i64 {
    if n < 2 { n } else { fib(n - 1) + fib(n - 2) }
}
```

`guard` is suitable for excluding conditions that do not meet the function entry, so that the main logic remains clear:

```vy
guard valid(input) else {
    return;
}
```

## Generics and type constraints

Generics allow the same definition to apply to multiple concrete types while retaining compile-time checks:

```vy
fn identity<T>(value: T) -> T { value }

let number = identity::<i64>(42);
let text = identity("vylang");
```

Use traits when you need to express shared capabilities. Generic constraints are checked during instantiation, and types that do not satisfy the constraints cannot enter the corresponding function or data structure.

Generic functions, structures, enumerations, and impl all generate concrete instances. `dyn Trait` is used for objects that need to be processed with different implementations at runtime; the applicable scenarios and restrictions of the two methods are different.

## Processing data structures with pattern matching

`match` can disassemble the enumeration payload and structure fields, and put the data shape and processing branches together:

```vy
enum Shape {
    Circle(f64),
    Rect { w: f64, h: f64 },
}

fn area(shape: Shape) -> f64 {
    match shape {
        Shape::Circle(r) => 3.141592 * r * r,
        Shape::Rect { w, h } => w * h,
    }
}
```

`Option<T>` and `Result` are handled in the same way, making absence and failure explicit information in the type.

## Functions, closures and callable values

Both functions and closures can be passed by value. Closures can capture values ​​in their environment and are suitable for handing over behavior to interfaces such as sorting, traversal, or asynchronous tasks.

Default parameters, named arguments, and trailing lambdas can reduce repetitive boilerplate; when using these capabilities, you should still keep parameter meanings and capture relationships clear.

## Statement level expressive ability

`for x, i in xs` can obtain elements and subscripts at the same time; types with the `next` protocol can also participate in iteration. String interpolation uses `f"...{expr}..."`.

Grammar can be parsed, but it does not mean that every execution method supports the same capability. When native output or other execution domains are involved, the current capability description should also be checked.

Next chapter, [A Deep Dive into Generics and Traits](/docs/intermediate/generics). Commonly used types and modules can be found in the independent [Standard Library Manual](/docs/standard-library).
