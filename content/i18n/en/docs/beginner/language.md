---
subtitle: First procedures, expressions and basic types
intro: Start with the first program and understand file entries, expressions, fixed-width types, and basic pattern matching.
points:
  - Write and run your first program
  - Using expressions and basic types
  - Understanding enumerations, null values, and failure
---

# Language guide

This guide is intended for readers who are new to vylang. You only need to prepare a `.vy` file to write, run and understand your first program.

## first program

New `hello.vy`:

```vy
fn main() {
    println("Hello, vylang!");
}
```

`fn` declares a function, `main` is the program entry point, and `println` outputs a line of text to the terminal. Run the following command:

```bash
vyc run hello.vy
```

When you need to generate native programs, use:

```bash
vyc exe hello.vy
```

## Values, variables and types

Use `let` to name the value. The compiler can usually infer the type, or it can write the type explicitly:

```vy
let count: i64 = 21;
let doubled = count * 2;
println(doubled);
```

In the beginner stage, first get to know these common types:

| type | use | Example |
|---|---|---|
| `i64` | 64-bit signed integer | `42` |
| `f64` | 64-bit floating point number | `3.14` |
| `bool` | Conditional judgment | `true`、`false` |
| `char` | single character | `'v'` |
| `str` | text | `"hello"` |

Numeric values ​​of different widths require explicit conversion, and the compiler will not silently change the way the value is represented.

## Make selections using expressions

`if` can not only control execution branches, but also directly generate a value. An expression without a semicolon at the end of a function returns the result:

```vy
fn absolute(value: i64) -> i64 {
    if value < 0 { -value } else { value }
}

fn main() {
    println(absolute(-42));
}
```

This program outputs `42`. `-> i64` means that the function returns a `i64` value.

## Use enumerations to express different situations

Enumerations put an explicit set of possibilities into the same type, and `match` handles them separately:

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

`match` checks that all situations have a destination and are suitable for describing shape, state, and result.

## Null values ​​and failure

vylang has no nullable reference. Use `Option<T>` when the value may not exist, use `Result` when the operation may fail. For example, after reading the first item of a list, two cases can be handled explicitly:

```vy
match values.first() {
    Some(value) => println(value),
    None => println("empty"),
}
```

Next chapter, [Learning Functions and Closures](/docs/beginner/functions).
